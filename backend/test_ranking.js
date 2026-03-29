const axios = require('axios');

async function testRanking() {
  try {
    const response = await axios.get('http://127.0.0.1:5000/api/wards/ranking');
    console.log('Ranking response:', JSON.stringify(response.data, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testRanking();
