# AirIntel-X – Hyperlocal AQI Intelligence Platform

A real-time air quality monitoring and prediction system that provides ward-level AQI insights, pollution source detection, and AI-powered forecasting.

## 🎯 Features

### Core Features
- **Real-time AQI Dashboard** - Live air quality monitoring with WebSocket updates
- **AI Prediction System** - 24-hour AQI forecasting using LightGBM
- **Ward-Level Rankings** - Compare air quality across different areas
- **Pollution Source Detection** - ML-based identification of pollution sources
- **Low Latency Architecture** - Redis caching and optimized data flow

### Advanced Features
- **Live Updates** - Real-time data pushed via WebSockets every 10 minutes
- **Source Fingerprinting** - Classifies pollution as Traffic, Industrial, Construction, or Biomass Burning
- **Interactive Visualizations** - Beautiful charts and responsive UI
- **Microservice Architecture** - Separated frontend, backend, and ML services

## 🧱 Tech Stack

### Frontend
- **React.js** + **Tailwind CSS**
- **Recharts** for data visualization
- **Socket.io-client** for real-time updates

### Backend
- **Node.js** + **Express.js**
- **Socket.io** (WebSocket)
- **MongoDB** (database)
- **Redis** (caching)
- **Axios** (API calls)

### ML Service
- **Python** + **FastAPI**
- **LightGBM** (AQI prediction)
- **Scikit-learn** (source classification)
- **Joblib** (model persistence)

### External APIs
- **OpenWeatherMap API** (AQI and weather data)

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- Python 3.8+
- MongoDB
- Redis
- OpenWeather API key

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Airintel-X
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your API keys
npm start
```

3. **ML Service Setup**
```bash
cd ml-service
pip install -r requirements.txt
python train_models.py
python main.py
```

4. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

### Environment Variables

#### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/airintel-x
REDIS_URL=redis://localhost:6379
OPENWEATHER_API_KEY=your_openweather_api_key_here
ML_SERVICE_URL=http://localhost:8000
```

## 📊 API Endpoints

### Backend (Port 5000)
- `GET /api/aqi/current` - Get current AQI data for all wards
- `GET /api/aqi/forecast?ward=<ward_name>` - Get 24-hour forecast
- `GET /api/wards/ranking` - Get ward-level AQI rankings
- `GET /api/health` - Health check

### ML Service (Port 8000)
- `POST /predict` - AQI prediction
- `POST /detect-source` - Pollution source detection
- `POST /predict-and-detect` - Combined prediction
- `GET /health` - Service health

## 🏗️ Architecture

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   React     │    │  Node.js    │    │   Python    │
│  Frontend   │◄──►│   Backend   │◄──►│  ML Service │
│  (Port 3000)│    │  (Port 5000)│    │  (Port 8000)│
└─────────────┘    └─────────────┘    └─────────────┘
       │                   │                   │
       │                   ▼                   ▼
       │            ┌─────────────┐    ┌─────────────┐
       │            │   MongoDB   │    │  LightGBM   │
       │            │  Database   │    │   Models    │
       │            └─────────────┘    └─────────────┘
       │                   │
       ▼                   ▼
┌─────────────┐    ┌─────────────┐
│   Socket.io │    │    Redis    │
│ (WebSockets)│    │    Cache    │
└─────────────┘    └─────────────┘
```

## 🤖 ML Models

### AQI Prediction Model
- **Algorithm**: LightGBM
- **Features**: PM2.5, PM10, Temperature, Humidity, Wind Speed, Hour
- **Target**: AQI value
- **Output**: Predicted AQI for next 24 hours

### Source Detection Model
- **Algorithm**: Random Forest Classifier
- **Features**: PM2.5, PM10, CO, NO₂ patterns
- **Target**: Pollution source category
- **Classes**: Traffic, Industrial, Construction, Biomass Burning

## 📱 Usage

1. **Open Dashboard** - Navigate to `http://localhost:3000`
2. **View Real-time Data** - See current AQI levels across all wards
3. **Check Forecasts** - View 24-hour AQI predictions
4. **Compare Wards** - Use ranking to identify most polluted areas
5. **Identify Sources** - Get AI-powered pollution source analysis

## 🔧 Development

### Running in Development Mode
```bash
# Backend
cd backend && npm run dev

# ML Service
cd ml-service && python main.py

# Frontend
cd frontend && npm start
```

### Training Models
```bash
cd ml-service
python train_models.py
```

## 📈 Performance Features

- **Redis Caching** - 60-second cache for API responses
- **WebSocket Updates** - Real-time data without polling
- **Precomputed Predictions** - ML inference every 10 minutes
- **Optimized Queries** - MongoDB aggregation for fast rankings
- **Responsive Design** - Mobile-friendly interface

## 🛠️ Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running on localhost:27017
   - Check connection string in .env

2. **Redis Connection Error**
   - Ensure Redis is running on localhost:6379
   - Verify Redis URL in environment

3. **ML Service Not Responding**
   - Check if models are trained (run train_models.py)
   - Verify FastAPI is running on port 8000

4. **OpenWeather API Errors**
   - Add valid API key to .env
   - Check API rate limits

## 📄 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For issues and questions, please open an issue on the GitHub repository.
