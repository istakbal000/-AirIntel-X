const mongoose = require('mongoose');
require('dotenv').config({ path: 'C:/Users/User/OneDrive/Desktop/Airintel-X/backend/.env' });

const aqiSchema = new mongoose.Schema({
  ward: String,
  aqi: Number,
  timestamp: { type: Date, default: Date.now }
});
const AQI = mongoose.model('AQI', aqiSchema);

async function checkData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    const count = await AQI.countDocuments();
    console.log('Total records:', count);
    
    const latest = await AQI.find().sort({ timestamp: -1 }).limit(10);
    console.log('Latest 10 records:');
    latest.forEach(r => {
      console.log(`${r.timestamp.toISOString()} - ${r.ward}: ${r.aqi}`);
    });
    
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

checkData();
