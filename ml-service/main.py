from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd
from typing import Dict, Any

app = FastAPI(title="AirIntel-X ML Service", version="1.0.0")

class AQIPredictionRequest(BaseModel):
    pm25: float
    pm10: float
    temperature: float
    humidity: float
    windSpeed: float
    hour: int

class SourceDetectionRequest(BaseModel):
    pm25: float
    pm10: float
    co: float
    no2: float

class AQIPredictionResponse(BaseModel):
    predictedAqi: float
    confidence: float

class SourceDetectionResponse(BaseModel):
    pollutionSource: str
    confidence: float

try:
    aqi_model = joblib.load('aqi_model.pkl')
    source_model = joblib.load('source_model.pkl')
    source_scaler = joblib.load('source_scaler.pkl')
    print("Models loaded successfully")
except FileNotFoundError:
    print("Models not found. Please run train_models.py first")
    aqi_model = None
    source_model = None
    source_scaler = None

@app.get("/")
async def root():
    return {"message": "AirIntel-X ML Service", "status": "running"}

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "aqi_model_loaded": aqi_model is not None,
        "source_model_loaded": source_model is not None
    }

@app.post("/predict", response_model=Dict[str, Any])
async def predict_aqi(request: AQIPredictionRequest):
    if aqi_model is None:
        raise HTTPException(status_code=503, detail="AQI model not loaded")
    
    try:
        features = np.array([[
            request.pm25,
            request.pm10,
            request.temperature,
            request.humidity,
            request.windSpeed,
            request.hour
        ]])
        
        prediction = aqi_model.predict(features)[0]
        prediction = max(50, min(500, float(prediction)))
        
        return {
            "predictedAqi": round(prediction, 2),
            "confidence": 0.85
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

@app.post("/detect-source", response_model=Dict[str, Any])
async def detect_pollution_source(request: SourceDetectionRequest):
    if source_model is None or source_scaler is None:
        raise HTTPException(status_code=503, detail="Source detection models not loaded")
    
    try:
        features = np.array([[
            request.pm25,
            request.pm10,
            request.co,
            request.no2
        ]])
        
        features_scaled = source_scaler.transform(features)
        prediction = source_model.predict(features_scaled)[0]
        probabilities = source_model.predict_proba(features_scaled)[0]
        confidence = float(np.max(probabilities))
        
        return {
            "pollutionSource": prediction,
            "confidence": round(confidence, 3)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Source detection error: {str(e)}")

@app.post("/predict-and-detect", response_model=Dict[str, Any])
async def predict_and_detect(
    aqi_data: AQIPredictionRequest,
    source_data: SourceDetectionRequest
):
    try:
        aqi_result = await predict_aqi(aqi_data)
        source_result = await detect_pollution_source(source_data)
        
        return {
            "predictedAqi": aqi_result["predictedAqi"],
            "pollutionSource": source_result["pollutionSource"],
            "aqiConfidence": aqi_result["confidence"],
            "sourceConfidence": source_result["confidence"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Combined prediction error: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
