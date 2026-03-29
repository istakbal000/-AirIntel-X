const mongoose = require('mongoose');

const wardSchema = new mongoose.Schema({
  name: String,
  lat: Number,
  lng: Number,
  baselineAqi: Number
});

module.exports = mongoose.model('Ward', wardSchema);
