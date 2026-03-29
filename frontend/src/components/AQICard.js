import React from 'react';

const AQICard = ({ data, liveUpdate, getAQIColor, getAQIBgColor, getAQILevel, selectedWard }) => {
  const isCorrectWard = liveUpdate?.ward === selectedWard;
  const currentAQI = (isCorrectWard ? liveUpdate.aqi : null) || data.aqi || 0;
  const predictedAQI = (isCorrectWard ? liveUpdate.predictedAqi : null) || data.predictedAqi || currentAQI;
  const currentPM25 = (isCorrectWard ? liveUpdate.pm25 : null) || data.pm25 || 0;
  const currentPM10 = (isCorrectWard ? liveUpdate.pm10 : null) || data.pm10 || 0;
  const temperature = (isCorrectWard ? liveUpdate.temperature : null) || data.temperature || 0;
  const humidity = (isCorrectWard ? liveUpdate.humidity : null) || data.humidity || 0;
  const windSpeed = (isCorrectWard ? liveUpdate.windSpeed : null) || data.windSpeed || 0;

  const getColor = (aqi) => {
    if (aqi <= 50) return '#22c55e';
    if (aqi <= 100) return '#eab308';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#a855f7';
    return '#be123c';
  };

  const aqiColor = getColor(currentAQI);
  const predColor = '#818cf8';

  const metrics = [
    { label: 'PM2.5', value: currentPM25.toFixed(1), unit: 'μg/m³', icon: '🔴' },
    { label: 'PM10', value: currentPM10.toFixed(1), unit: 'μg/m³', icon: '🟠' },
    { label: 'Temp', value: temperature.toFixed(1) + '°', unit: 'Celsius', icon: '🌡️' },
    { label: 'Humidity', value: humidity.toFixed(0) + '%', unit: 'Relative', icon: '💧' },
  ];

  return (
    <div className="chart-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h2 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 4 }}>
            {selectedWard}
          </h2>
          <p style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>Real-time Air Quality Monitor</p>
        </div>
        {isCorrectWard && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '5px 12px', borderRadius: 999,
            background: 'rgba(34, 197, 94, 0.1)',
            border: '1px solid rgba(34, 197, 94, 0.2)',
          }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} className="animate-pulse-glow" />
            <span style={{ fontSize: '0.7rem', color: '#4ade80', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Live</span>
          </div>
        )}
      </div>

      {/* AQI Gauges */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
        {/* Current */}
        <div style={{
          padding: 24, borderRadius: 16, textAlign: 'center',
          background: `rgba(${aqiColor === '#22c55e' ? '34,197,94' : aqiColor === '#eab308' ? '234,179,8' : aqiColor === '#f97316' ? '249,115,22' : aqiColor === '#ef4444' ? '239,68,68' : aqiColor === '#a855f7' ? '168,85,247' : '190,18,60'}, 0.06)`,
          border: `1px solid rgba(${aqiColor === '#22c55e' ? '34,197,94' : aqiColor === '#eab308' ? '234,179,8' : aqiColor === '#f97316' ? '249,115,22' : aqiColor === '#ef4444' ? '239,68,68' : aqiColor === '#a855f7' ? '168,85,247' : '190,18,60'}, 0.12)`,
        }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current AQI</p>
          <div className="font-display" style={{ fontSize: '3.5rem', fontWeight: 800, color: aqiColor, lineHeight: 1 }}>
            {Math.round(currentAQI)}
          </div>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: aqiColor, marginTop: 8 }}>
            {getAQILevel(currentAQI)}
          </p>
        </div>

        {/* Predicted */}
        <div style={{
          padding: 24, borderRadius: 16, textAlign: 'center',
          background: 'rgba(99, 102, 241, 0.06)',
          border: '1px solid rgba(99, 102, 241, 0.12)',
        }}>
          <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>AI Predicted</p>
          <div className="font-display" style={{ fontSize: '3.5rem', fontWeight: 800, color: predColor, lineHeight: 1 }}>
            {Math.round(predictedAQI)}
          </div>
          <p style={{ fontSize: '0.82rem', fontWeight: 600, color: predColor, marginTop: 8 }}>
            24-Hour Forecast
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 20 }}>
        {metrics.map((m, i) => (
          <div key={i} style={{
            padding: '14px 12px', borderRadius: 12, textAlign: 'center',
            background: 'rgba(30, 41, 59, 0.5)',
            border: '1px solid rgba(148,163,184,0.04)',
          }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{m.label}</div>
            <div className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text)' }}>{m.value}</div>
            <div style={{ fontSize: '0.6rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{m.unit}</div>
          </div>
        ))}
      </div>

      {/* Location Details */}
      <div style={{
        padding: '16px 20px', borderRadius: 16,
        background: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 15 }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(99, 102, 241, 0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.2rem'
          }}>
            📍
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-text)' }}>Coordinates</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontFamily: 'monospace' }}>
              LAT: {(liveUpdate?.lat || data.lat || 28.6139).toFixed(4)}° / LNG: {(liveUpdate?.lng || data.lng || 77.2090).toFixed(4)}°
            </div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{
            fontSize: '0.65rem', color: '#818cf8', fontWeight: 700,
            textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 2
          }}>
            Region
          </div>
          <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-text)' }}>Central Delhi, India</div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: 20, paddingTop: 16,
        borderTop: '1px solid rgba(148,163,184,0.06)',
        fontSize: '0.75rem', color: 'var(--color-text-muted)',
      }}>
        <div style={{ display: 'flex', gap: 16 }}>
          <span>Wind: {windSpeed.toFixed(1)} m/s</span>
          <span>CO: {(data.co || 0).toFixed(1)} mg/m³</span>
          <span>NO₂: {(data.no2 || 0).toFixed(1)} μg/m³</span>
        </div>
        <span>Updated: {new Date(liveUpdate?.timestamp || data.timestamp).toLocaleTimeString()}</span>
      </div>
    </div>
  );
};

export default AQICard;
