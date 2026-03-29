const axios = require('axios');
const { calculateIndian_AQI } = require('./calculateAqi');

const fetchAQIData = async (lat, lng) => {
  try {
    const response = await axios.get(
      `http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lng}&appid=${process.env.OPENWEATHER_API_KEY}`
    );

    if (response.data.list && response.data.list.length > 0) {
      const airQuality = response.data.list[0];
      const components = airQuality.components;
      
      const indianAqi = calculateIndian_AQI({
        pm25: components.pm2_5,
        pm10: components.pm10,
        no2: components.no2,
        o3: components.o3,
        so2: components.so2,
        co: components.co / 1000,
        nh3: components.nh3
      });

      return {
        pm25: components.pm2_5,
        pm10: components.pm10,
        co: components.co,
        no2: components.no2,
        so2: components.so2,
        o3: components.o3,
        aqi: indianAqi
      };
    }
    return null;
  } catch (error) {
    console.error('Error fetching AQI data from OpenWeatherMap:', error);
    return null;
  }
};

const fetchAQIForecast = async (lat, lng) => {
  try {
    const response = await axios.get(
      `http://api.openweathermap.org/data/2.5/air_pollution/forecast?lat=${lat}&lon=${lng}&appid=${process.env.OPENWEATHER_API_KEY}`
    );
    
    if (response.data.list && response.data.list.length > 0) {
      return response.data.list.map(item => {
        const components = item.components;
        const indianAqi = calculateIndian_AQI({
          pm25: components.pm2_5,
          pm10: components.pm10,
          no2: components.no2,
          o3: components.o3,
          so2: components.so2,
          co: components.co / 1000,
          nh3: components.nh3
        });

        return {
          aqi: indianAqi,
          timestamp: new Date(item.dt * 1000)
        };
      });
    }
    return null;
  } catch (error) {
    console.error('Error fetching AQI forecast from OpenWeatherMap:', error);
    return null;
  }
};

const fetchWeatherData = async (lat, lng) => {
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${process.env.OPENWEATHER_API_KEY}`
    );
    return {
      temperature: response.data.main.temp - 273.15,
      humidity: response.data.main.humidity,
      windSpeed: response.data.wind.speed
    };
  } catch (error) {
    console.error('Error fetching weather data:', error);
    return {
      temperature: 25,
      humidity: 60,
      windSpeed: 5
    };
  }
};

module.exports = { fetchAQIData, fetchAQIForecast, fetchWeatherData };
