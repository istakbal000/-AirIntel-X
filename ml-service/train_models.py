import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
import lightgbm as lgb
import joblib
import random

def generate_sample_data():
    np.random.seed(42)
    n_samples = 1000
    
    data = {
        'pm25': np.random.uniform(20, 300, n_samples),
        'pm10': np.random.uniform(30, 400, n_samples),
        'temperature': np.random.uniform(10, 40, n_samples),
        'humidity': np.random.uniform(20, 90, n_samples),
        'windSpeed': np.random.uniform(0, 20, n_samples),
        'hour': np.random.randint(0, 24, n_samples),
        'co': np.random.uniform(0, 10, n_samples),
        'no2': np.random.uniform(10, 150, n_samples)
    }
    
    df = pd.DataFrame(data)
    
    df['aqi'] = (
        df['pm25'] * 2 +
        df['pm10'] * 1.5 +
        (100 - df['humidity']) * 0.5 +
        (30 - df['windSpeed']) * 2 +
        np.random.normal(0, 20, n_samples)
    )
    df['aqi'] = np.clip(df['aqi'], 50, 500)
    
    def detect_source(row):
        pm25_pm10_ratio = row['pm25'] / row['pm10']
        
        if pm25_pm10_ratio > 0.8 and row['no2'] > 80:
            return 'Traffic'
        elif row['pm10'] > 250 and row['pm25'] > 200:
            return 'Construction'
        elif row['co'] > 5 and row['no2'] > 100:
            return 'Industrial'
        elif row['pm25'] > 150 and row['hour'] >= 18 and row['hour'] <= 22:
            return 'Biomass Burning'
        else:
            return 'Traffic'
    
    df['pollutionSource'] = df.apply(detect_source, axis=1)
    
    return df

def train_aqi_model():
    print("Training AQI prediction model...")
    df = generate_sample_data()
    
    features = ['pm25', 'pm10', 'temperature', 'humidity', 'windSpeed', 'hour']
    X = df[features]
    y = df['aqi']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    train_data = lgb.Dataset(X_train, label=y_train)
    test_data = lgb.Dataset(X_test, label=y_test, reference=train_data)
    
    params = {
        'objective': 'regression',
        'metric': 'rmse',
        'boosting_type': 'gbdt',
        'num_leaves': 31,
        'learning_rate': 0.05,
        'feature_fraction': 0.9
    }
    
    model = lgb.train(params, train_data, valid_sets=[test_data], num_boost_round=100, callbacks=[lgb.log_evaluation(10)])
    
    joblib.dump(model, 'aqi_model.pkl')
    print("AQI model saved as aqi_model.pkl")
    
    return model

def train_source_detection_model():
    print("Training pollution source detection model...")
    df = generate_sample_data()
    
    features = ['pm25', 'pm10', 'co', 'no2']
    X = df[features]
    y = df['pollutionSource']
    
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)
    
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    joblib.dump(model, 'source_model.pkl')
    joblib.dump(scaler, 'source_scaler.pkl')
    print("Source detection model saved as source_model.pkl")
    
    return model

if __name__ == "__main__":
    train_aqi_model()
    train_source_detection_model()
    print("Model training completed!")
