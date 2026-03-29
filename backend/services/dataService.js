const axios = require('axios');
const bcrypt = require('bcryptjs');
const Ward = require('../models/Ward');
const User = require('../models/User');
const AQI = require('../models/AQI');
const { fetchAQIData, fetchWeatherData } = require('../utils/aqiUtils');

const CALIBRATION_FACTOR = 1.25;

const initializeWards = async () => {
  const wardsExist = await Ward.countDocuments();
  if (wardsExist === 0) {
    const wards = [
      { name: 'Ward 1 - Downtown', lat: 28.6139, lng: 77.2090, baselineAqi: 150 },
      { name: 'Ward 2 - Industrial', lat: 28.6639, lng: 77.2590, baselineAqi: 200 },
      { name: 'Ward 3 - Residential', lat: 28.5639, lng: 77.1590, baselineAqi: 120 },
      { name: 'Ward 4 - Commercial', lat: 28.6239, lng: 77.2190, baselineAqi: 180 },
      { name: 'Ward 5 - Park Area', lat: 28.5839, lng: 77.1890, baselineAqi: 80 }
    ];
    await Ward.insertMany(wards);
    console.log('Sample wards initialized');
  }

  const usersExist = await User.countDocuments();
  if (usersExist === 0) {
    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);

    const demoUsers = [
      { name: 'System Administrator', email: 'admin@airintel-x.com', password: adminPassword, role: 'admin' },
      { name: 'Regional Officer', email: 'officer@airintel-x.com', password: adminPassword, role: 'officer' },
      { name: 'Standard User', email: 'user@airintel-x.com', password: userPassword, role: 'user' }
    ];
    await User.insertMany(demoUsers);
    console.log('Demo users initialized');
  }
};

const getMLPrediction = async (data) => {
  try {
    const mlData = {
      ...data,
      hour: new Date(data.timestamp).getHours()
    };
    const response = await axios.post(`${process.env.ML_SERVICE_URL}/predict`, mlData);
    return response.data;
  } catch (error) {
    console.error('Error getting ML prediction:', error.message);
    return { predictedAqi: data.aqi || 100, pollutionSource: 'Traffic' };
  }
};

const generateAQIData = async (redisClient, io) => {
  try {
    const wards = await Ward.find();
    const users = await User.find();

    for (const ward of wards) {
      try {
        const weather = await fetchWeatherData(ward.lat, ward.lng);
        const aqiData = await fetchAQIData(ward.lat, ward.lng);

        if (!aqiData) {
          console.warn(`No real-time data available for ${ward.name}. Skipping update.`);
          continue;
        }

        const regionalProfile = (ward.baselineAqi || 150) / 150;
        
        const aqi = (aqiData.aqi || 100) * regionalProfile * CALIBRATION_FACTOR;
        const pm25 = (aqiData.pm25 || 50) * regionalProfile * CALIBRATION_FACTOR;
        const pm10 = (aqiData.pm10 || 100) * regionalProfile * CALIBRATION_FACTOR;
        const co = (aqiData.co || 200) * regionalProfile;
        const no2 = (aqiData.no2 || 20) * regionalProfile;

        const data = {
          ward: ward.name,
          aqi: Math.round(aqi),
          pm25: pm25,
          pm10: pm10,
          co: co,
          no2: no2,
          temperature: weather.temperature,
          humidity: weather.humidity,
          windSpeed: weather.windSpeed,
          timestamp: new Date(),
          lat: ward.lat,
          lng: ward.lng
        };

        const mlResult = await getMLPrediction(data);
        data.predictedAqi = mlResult.predictedAqi;
        data.pollutionSource = mlResult.pollutionSource;

        const aqiRecord = new AQI(data);
        await aqiRecord.save();

        await redisClient.setEx(`aqi:${ward.name}`, 300, JSON.stringify(data));
        io.emit('aqi-update', data);

        // Smart Alerts Engine
        for (const user of users) {
          const threshold = user.aqiThreshold || 150;
          if (data.predictedAqi >= threshold) {
            io.to(user._id.toString()).emit('smart-alert', {
              ward: data.ward,
              predictedAqi: data.predictedAqi,
              threshold: threshold,
              message: `Alert: Predicted AQI for ${data.ward} (${data.predictedAqi}) exceeds your threshold of ${threshold}.`,
              timestamp: new Date()
            });
          }
        }

      } catch (err) {
        console.error(`ERROR: Failed to update data for ${ward.name}:`, err.message);
      }
    }

    console.log(`AQI data generated & calibrated - Database: MongoDB`);
  } catch (error) {
    console.error('CRITICAL ERROR during AQI generation:', error.message);
  }
};

module.exports = { initializeWards, generateAQIData };
