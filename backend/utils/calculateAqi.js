/**
 * Indian National Air Quality Index (NAQI) Calculator
 * Based on the standards set by the Central Pollution Control Board (CPCB), India.
 */

const BREAKPOINTS = {
  pm25: [
    { low: 0, high: 30, iLow: 0, iHigh: 50 },
    { low: 31, high: 60, iLow: 51, iHigh: 100 },
    { low: 61, high: 90, iLow: 101, iHigh: 200 },
    { low: 91, high: 120, iLow: 201, iHigh: 300 },
    { low: 121, high: 250, iLow: 301, iHigh: 400 },
    { low: 251, high: 500, iLow: 401, iHigh: 500 }
  ],
  pm10: [
    { low: 0, high: 50, iLow: 0, iHigh: 50 },
    { low: 51, high: 100, iLow: 51, iHigh: 100 },
    { low: 101, high: 250, iLow: 101, iHigh: 200 },
    { low: 251, high: 350, iLow: 201, iHigh: 300 },
    { low: 351, high: 430, iLow: 301, iHigh: 400 },
    { low: 431, high: 600, iLow: 401, iHigh: 500 }
  ],
  no2: [
    { low: 0, high: 40, iLow: 0, iHigh: 50 },
    { low: 41, high: 80, iLow: 51, iHigh: 100 },
    { low: 81, high: 180, iLow: 101, iHigh: 200 },
    { low: 181, high: 280, iLow: 201, iHigh: 300 },
    { low: 281, high: 400, iLow: 301, iHigh: 400 },
    { low: 401, high: 600, iLow: 401, iHigh: 500 }
  ],
  o3: [
    { low: 0, high: 50, iLow: 0, iHigh: 50 },
    { low: 51, high: 100, iLow: 51, iHigh: 100 },
    { low: 101, high: 168, iLow: 101, iHigh: 200 },
    { low: 169, high: 208, iLow: 201, iHigh: 300 },
    { low: 209, high: 748, iLow: 301, iHigh: 400 },
    { low: 749, high: 1000, iLow: 401, iHigh: 500 }
  ],
  co: [
    { low: 0, high: 1, iLow: 0, iHigh: 50 },
    { low: 1.1, high: 2, iLow: 51, iHigh: 100 },
    { low: 2.1, high: 10, iLow: 101, iHigh: 200 },
    { low: 11, high: 17, iLow: 201, iHigh: 300 },
    { low: 18, high: 34, iLow: 301, iHigh: 400 },
    { low: 35, high: 60, iLow: 401, iHigh: 500 }
  ],
  so2: [
    { low: 0, high: 40, iLow: 0, iHigh: 50 },
    { low: 41, high: 80, iLow: 51, iHigh: 100 },
    { low: 81, high: 380, iLow: 101, iHigh: 200 },
    { low: 381, high: 800, iLow: 201, iHigh: 300 },
    { low: 801, high: 1600, iLow: 301, iHigh: 400 },
    { low: 1601, high: 2000, iLow: 401, iHigh: 500 }
  ],
  nh3: [
    { low: 0, high: 200, iLow: 0, iHigh: 50 },
    { low: 201, high: 400, iLow: 51, iHigh: 100 },
    { low: 401, high: 800, iLow: 101, iHigh: 200 },
    { low: 801, high: 1200, iLow: 201, iHigh: 300 },
    { low: 1201, high: 1800, iLow: 301, iHigh: 400 },
    { low: 1801, high: 2500, iLow: 401, iHigh: 500 }
  ]
};

function calculateSubIndex(concentration, pollutant) {
  const points = BREAKPOINTS[pollutant];
  if (!points || concentration === undefined || concentration === null) return 0;

  // Find the first breakpoint where the concentration is within range [low, high]
  // To handle decimal values between gaps (like 30.5), we use the next upper breakpoint
  const b = points.find(p => concentration <= p.high);
  
  if (!b) {
    // If concentration exceeds the highest breakpoint, return max (500)
    if (concentration > points[points.length - 1].high) return 500;
    return 0;
  }

  // To prevent Division by Zero if high == low (though not in our data)
  if (b.high === b.low) return b.iHigh;

  const subIndex = ((b.iHigh - b.iLow) / (b.high - b.low)) * (concentration - b.low) + b.iLow;
  return Math.round(Math.max(0, subIndex));
}

/**
 * Calculates the Indian AQI based on provided pollutant concentrations.
 * It follows the rule: AQI = Max(Sub-indices of pollutants)
 * At least 3 pollutants (including one of PM10/PM2.5) should be present.
 */
function calculateIndian_AQI(pollutants) {
  const subIndices = [];
  
  if (pollutants.pm25 !== undefined) subIndices.push(calculateSubIndex(pollutants.pm25, 'pm25'));
  if (pollutants.pm10 !== undefined) subIndices.push(calculateSubIndex(pollutants.pm10, 'pm10'));
  if (pollutants.no2 !== undefined) subIndices.push(calculateSubIndex(pollutants.no2, 'no2'));
  if (pollutants.o3 !== undefined) subIndices.push(calculateSubIndex(pollutants.o3, 'o3'));
  if (pollutants.co !== undefined) subIndices.push(calculateSubIndex(pollutants.co, 'co'));
  if (pollutants.so2 !== undefined) subIndices.push(calculateSubIndex(pollutants.so2, 'so2'));
  if (pollutants.nh3 !== undefined) subIndices.push(calculateSubIndex(pollutants.nh3, 'nh3'));

  if (subIndices.length === 0) return 0;
  
  return Math.max(...subIndices);
}

module.exports = { calculateIndian_AQI };
