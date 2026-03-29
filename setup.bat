@echo off
echo 🚀 Setting up AirIntel-X - Hyperlocal AQI Intelligence Platform
echo ==========================================================

echo 📋 Checking prerequisites...

where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+ first.
    pause
    exit /b 1
)

where python >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Python is not installed. Please install Python 3.8+ first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check completed

echo.
echo 🔧 Setting up Backend...
cd backend

if not exist "node_modules" (
    npm install
    echo ✅ Backend dependencies installed
) else (
    echo ✅ Backend dependencies already installed
)

if not exist ".env" (
    echo PORT=5000 > .env
    echo MONGODB_URI=mongodb://localhost:27017/airintel-x >> .env
    echo REDIS_URL=redis://localhost:6379 >> .env
    echo OPENAQ_API_URL=https://api.openaq.org/v2 >> .env
    echo OPENWEATHER_API_KEY=your_openweather_api_key_here >> .env
    echo ML_SERVICE_URL=http://localhost:8000 >> .env
    echo ⚠️  Please edit backend\.env with your OpenWeather API key
) else (
    echo ✅ Backend .env file exists
)

cd ..

echo.
echo 🤖 Setting up ML Service...
cd ml-service

if not exist "venv" (
    python -m venv venv
    echo ✅ Python virtual environment created
)

call venv\Scripts\activate.bat

if not exist "venv\pyvenv.cfg" (
    pip install -r requirements.txt
    echo ✅ ML Service dependencies installed
) else (
    echo ✅ ML Service dependencies already installed
)

if not exist "aqi_model.pkl" (
    echo 🧠 Training ML models...
    python train_models.py
    echo ✅ ML models trained and saved
) else (
    echo ✅ ML models already trained
)

cd ..

echo.
echo 🎨 Setting up Frontend...
cd frontend

if not exist "node_modules" (
    npm install
    echo ✅ Frontend dependencies installed
) else (
    echo ✅ Frontend dependencies already installed
)

cd ..

echo.
echo 🎉 Setup completed successfully!
echo.
echo 📝 Next Steps:
echo 1. Edit backend\.env with your OpenWeather API key
echo 2. Make sure MongoDB and Redis are running
echo 3. Start the services:
echo.
echo    # Terminal 1 - Backend
echo    cd backend ^&^& npm start
echo.
echo    # Terminal 2 - ML Service
echo    cd ml-service ^&^& venv\Scripts\activate ^&^& python main.py
echo.
echo    # Terminal 3 - Frontend
echo    cd frontend ^&^& npm start
echo.
echo 4. Open http://localhost:3000 in your browser
echo.
echo 🌟 Enjoy using AirIntel-X!
pause
