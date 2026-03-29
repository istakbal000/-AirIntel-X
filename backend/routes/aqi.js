const express = require('express');
const router = express.Router();
const redis = require('redis'); // This might need the client from server.js
const AQI = require('../models/AQI');
const Ward = require('../models/Ward');

module.exports = (redisClient, fetchAQIForecast) => {
  // @route   GET /api/aqi/current
  // @desc    Get current AQI data for all wards
  router.get('/current', async (req, res) => {
    try {
      const cacheKey = 'aqi:all';
      const cached = await redisClient.get(cacheKey);
      if (cached) return res.json(JSON.parse(cached));

      const latestData = await AQI.aggregate([
        { $sort: { timestamp: -1 } },
        { $group: { _id: '$ward', doc: { $first: '$$ROOT' } } },
        { $replaceRoot: { newRoot: '$doc' } }
      ]);

      await redisClient.setEx(cacheKey, 60, JSON.stringify(latestData));
      res.json(latestData);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch current data', message: error.message });
    }
  });

  // @route   GET /api/aqi/forecast
  // @desc    Get AQI forecast for a specific ward
  router.get('/forecast', async (req, res) => {
    try {
      const wardName = req.query.ward || 'Ward 1 - Downtown';
      const ward = await Ward.findOne({ name: wardName });
      
      if (!ward) return res.status(404).json({ error: 'Ward not found' });

      const forecastData = await fetchAQIForecast(ward.lat, ward.lng);
      if (!forecastData) return res.status(500).json({ error: 'Failed to fetch forecast' });

      const now = Date.now();
      const next24h = now + 24 * 60 * 60 * 1000;
      const filteredForecast = forecastData
        .filter(item => item.timestamp.getTime() > now && item.timestamp.getTime() <= next24h)
        .map((item, index) => ({
          hour: index + 1,
          aqi: item.aqi,
          timestamp: item.timestamp
        }));

      res.json(filteredForecast);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch forecast', message: error.message });
    }
  });

  // @route   GET /api/wards/ranking
  // @desc    Get ranking of wards by AQI
  router.get('/ranking', async (req, res) => {
    try {
      const cacheKey = 'wards:ranking';
      const cached = await redisClient.get(cacheKey);
      if (cached) return res.json(JSON.parse(cached));

      const ranking = await AQI.aggregate([
        { $sort: { timestamp: -1 } },
        { $group: { _id: '$ward', latestAqi: { $first: '$aqi' }, latestSource: { $first: '$pollutionSource' } } },
        { $sort: { latestAqi: -1 } },
        { $project: { ward: '$_id', aqi: '$latestAqi', pollutionSource: '$latestSource', _id: 0 } }
      ]);

      await redisClient.setEx(cacheKey, 60, JSON.stringify(ranking));
      res.json(ranking);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch rankings', message: error.message });
    }
  });

  // @route   POST /api/aqi/simulate
  // @desc    Simulate AQI reduction based on source
  router.post('/simulate', async (req, res) => {
    try {
      const { currentAqi, source } = req.body;
      
      let reduction = 0;
      switch (source) {
        case 'Traffic': reduction = 0.20; break;
        case 'Construction': reduction = 0.15; break;
        case 'Industrial': reduction = 0.25; break;
        case 'Biomass Burning': reduction = 0.10; break;
        default: reduction = 0.05; break;
      }
      
      const simulatedAqi = Math.max(0, currentAqi - (currentAqi * reduction));
      res.json({ simulatedAqi: Math.round(simulatedAqi), reductionPercent: reduction * 100 });
    } catch (error) {
      res.status(500).json({ error: 'Failed to simulate', message: error.message });
    }
  });

  // @route   POST /api/aqi/advisory
  // @desc    Get tailored health advisory based on user profile
  router.post('/advisory', async (req, res) => {
    try {
      const { aqi, profile } = req.body;
      let advisory = 'Maintain normal activities. Air quality is acceptable.';
      
      const healthProfile = profile || 'Normal';

      if (aqi <= 50) {
        advisory = 'Air quality is excellent. Great day for outdoor activities!';
      } else if (aqi <= 100) {
        if (healthProfile === 'Asthma' || healthProfile === 'Heart Patient') {
          advisory = 'Air quality is mostly acceptable, but unusually sensitive individuals should consider limiting prolonged outdoor exertion.';
        } else {
          advisory = 'Air quality is acceptable. Favorable for most people.';
        }
      } else if (aqi <= 150) {
        if (healthProfile === 'Asthma') {
          advisory = 'Sensitive group alert: Reduce prolonged outdoor exertion. Keep inhaler handy.';
        } else if (healthProfile === 'Heart Patient') {
          advisory = 'Sensitive group alert: Reduce heavy outdoor exertion. Monitor for any symptoms.';
        } else {
          advisory = 'Unusually sensitive individuals should limit outdoor activities.';
        }
      } else if (aqi <= 200) {
        if (healthProfile === 'Asthma') {
          advisory = 'Asthma Alert: Avoid prolonged outdoor exertion. Strictly stay indoors with air purification. Keep inhalers nearby.';
        } else if (healthProfile === 'Heart Patient') {
          advisory = 'Heart Patient Alert: Avoid all outdoor exertion. Rest indoors and monitor heart rate. Contact doctor if feeling unwell.';
        } else {
          advisory = 'Everyone may begin to experience health effects. Limit outdoor activities.';
        }
      } else {
        if (healthProfile === 'Asthma') {
          advisory = 'CRITICAL ASTHMA WARNING: Hazardous conditions. Strictly remain indoors. High risk of severe respiratory distress.';
        } else if (healthProfile === 'Heart Patient') {
          advisory = 'CRITICAL HEART WARNING: Hazardous conditions. Strictly remain indoors. High risk of cardiovascular events.';
        } else {
          advisory = 'Hazardous conditions. Everyone should avoid outdoor physical activities. Keep doors and windows closed.';
        }
      }

      res.json({ advisory, profile: healthProfile, aqi });
    } catch (error) {
      res.status(500).json({ error: 'Failed to generate advisory', message: error.message });
    }
  });

  return router;
};
