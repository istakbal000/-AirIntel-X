const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const mongoose = require('mongoose');
const redis = require('redis');
const cors = require('cors');
const cron = require('node-cron');
require('dotenv').config();

// Utils and Services
const { fetchAQIForecast } = require('./utils/aqiUtils');
const { initializeWards, generateAQIData } = require('./services/dataService');

// Express App and Server Initialization
const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: ["http://127.0.0.1:3000", "http://localhost:3000", "http://localhost:3001"],
    methods: ["GET", "POST"],
    credentials: true
  },
  pingTimeout: 30000,
  pingInterval: 10000
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ["http://127.0.0.1:3000", "http://localhost:3000", "http://localhost:3001"],
  credentials: true
}));
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch((err) => {
    console.error('CRITICAL ERROR: MongoDB connection failed:', err.message);
    process.exit(1);
  });

// Redis configuration
const redisClient = redis.createClient({
  url: process.env.REDIS_URL,
  socket: {
    connectTimeout: 5000,
    reconnectStrategy: (retries) => {
      if (retries > 5) return new Error('Redis connection failed permanently');
      return Math.min(retries * 500, 2000);
    }
  }
});

redisClient.on('error', (err) => {
  if (!err.message?.includes('closed')) {
    console.error('CRITICAL ERROR: Redis Client Exception:', err.message || err);
  }
});

console.log('Attempting to connect to Redis...');
redisClient.connect()
  .then(() => console.log('Redis connected successfully'))
  .catch((err) => {
    console.error('CRITICAL ERROR: Redis connection failed:', err.message || err);
    process.exit(1);
  });

// Routes Implementation
const authRoutes = require('./routes/auth');
const aqiRoutes = require('./routes/aqi')(redisClient, fetchAQIForecast);

app.use('/api/auth', authRoutes);
app.use('/api/aqi', aqiRoutes);
app.use('/api/wards', aqiRoutes); // AQI routes also handle ward ranking

const chatRoutes = require('./routes/chat');
app.use('/chat', chatRoutes);
app.use('/api/chat', chatRoutes); // Support both paths just in case

// Legacy health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date(),
    mongodb: 'connected',
    redis: 'connected'
  });
});

// Socket.io
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('register', (userId) => {
    socket.join(userId);
    console.log(`User ${userId} registered for alerts`);
  });

  socket.on('disconnect', () => console.log('Client disconnected:', socket.id));
});
// Background Tasks
cron.schedule('*/1 * * * *', () => generateAQIData(redisClient, io));

// Startup
initializeWards().then(() => {
  generateAQIData(redisClient, io);
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log('Role-based Auth & Modular Architecture Ready.');
  });
});
