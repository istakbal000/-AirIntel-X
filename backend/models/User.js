const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'officer', 'user', 'public'], default: 'public' },
  healthProfile: { 
    type: String, 
    enum: ['Normal', 'Asthma', 'Heart Patient'], 
    default: 'Normal' 
  },
  aqiThreshold: { 
    type: Number, 
    default: 150 
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
