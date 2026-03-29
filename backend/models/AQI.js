const mongoose = require('mongoose');

const aqiSchema = new mongoose.Schema({
  ward: String,
  aqi: Number,
  pm25: Number,
  pm10: Number,
  co: Number,
  no2: Number,
  temperature: Number,
  humidity: Number,
  windSpeed: Number,
  timestamp: { type: Date, default: Date.now },
  predictedAqi: Number,
  pollutionSource: String,
  lat: Number,
  lng: Number
});

module.exports = mongoose.model('AQI', aqiSchema);
