#!/bin/bash

echo "🚀 Setting up AirIntel-X - Hyperlocal AQI Intelligence Platform"
echo "=========================================================="

# Check if required tools are installed
echo "📋 Checking prerequisites..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check Python
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.8+ first."
    exit 1
fi

# Check MongoDB
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB service."
fi

# Check Redis
if ! command -v redis-server &> /dev/null; then
    echo "⚠️  Redis is not running. Please start Redis service."
fi

echo "✅ Prerequisites check completed"

# Setup Backend
echo ""
echo "🔧 Setting up Backend..."
cd backend

if [ ! -f "node_modules" ]; then
    npm install
    echo "✅ Backend dependencies installed"
else
    echo "✅ Backend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    cp .env .env.example 2>/dev/null || echo "PORT=5000
MONGODB_URI=mongodb://localhost:27017/airintel-x
REDIS_URL=redis://localhost:6379
OPENAQ_API_URL=https://api.openaq.org/v2
OPENWEATHER_API_KEY=your_openweather_api_key_here
ML_SERVICE_URL=http://localhost:8000" > .env
    echo "⚠️  Please edit backend/.env with your OpenWeather API key"
else
    echo "✅ Backend .env file exists"
fi

cd ..

# Setup ML Service
echo ""
echo "🤖 Setting up ML Service..."
cd ml-service

if [ ! -d "venv" ]; then
    python3 -m venv venv
    echo "✅ Python virtual environment created"
fi

source venv/bin/activate

if [ ! -f "venv/pyvenv.cfg" ]; then
    pip install -r requirements.txt
    echo "✅ ML Service dependencies installed"
else
    echo "✅ ML Service dependencies already installed"
fi

# Train models
if [ ! -f "aqi_model.pkl" ]; then
    echo "🧠 Training ML models..."
    python train_models.py
    echo "✅ ML models trained and saved"
else
    echo "✅ ML models already trained"
fi

cd ..

# Setup Frontend
echo ""
echo "🎨 Setting up Frontend..."
cd frontend

if [ ! -f "node_modules" ]; then
    npm install
    echo "✅ Frontend dependencies installed"
else
    echo "✅ Frontend dependencies already installed"
fi

cd ..

echo ""
echo "🎉 Setup completed successfully!"
echo ""
echo "📝 Next Steps:"
echo "1. Edit backend/.env with your OpenWeather API key"
echo "2. Make sure MongoDB and Redis are running"
echo "3. Start the services:"
echo ""
echo "   # Terminal 1 - Backend"
echo "   cd backend && npm start"
echo ""
echo "   # Terminal 2 - ML Service"
echo "   cd ml-service && source venv/bin/activate && python main.py"
echo ""
echo "   # Terminal 3 - Frontend"
echo "   cd frontend && npm start"
echo ""
echo "4. Open http://localhost:3000 in your browser"
echo ""
echo "🌟 Enjoy using AirIntel-X!"
