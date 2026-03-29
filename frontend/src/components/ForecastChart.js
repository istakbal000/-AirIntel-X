import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ForecastChart = ({ forecast }) => {

  const formatXAxis = (hour) => `${hour}h`;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const getColor = (aqi) => {
        if (aqi <= 50) return '#22c55e';
        if (aqi <= 100) return '#eab308';
        if (aqi <= 150) return '#f97316';
        if (aqi <= 200) return '#ef4444';
        return '#a855f7';
      };
      return (
        <div style={{
          padding: '12px 16px', borderRadius: 12,
          background: 'rgba(15, 23, 42, 0.95)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(148,163,184,0.1)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}>
          <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 6 }}>
            Hour {label}:00 – {label + 1}:00
          </p>
          <p style={{ fontSize: '1.1rem', fontWeight: 700, color: getColor(data.aqi) }}>
            AQI: {Math.round(data.aqi)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="chart-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 4 }}>
            24-Hour AQI Forecast
          </h3>
          <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>AI-predicted air quality trend</p>
        </div>
        <div style={{
          padding: '6px 14px', borderRadius: 999,
          background: 'rgba(99, 102, 241, 0.1)',
          border: '1px solid rgba(99, 102, 241, 0.15)',
          fontSize: '0.72rem', fontWeight: 600, color: 'var(--color-primary-light)',
        }}>
          LightGBM
        </div>
      </div>

      {forecast.length > 0 ? (
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={forecast} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.06)" vertical={false} />
            <XAxis
              dataKey="hour"
              tickFormatter={formatXAxis}
              stroke="rgba(148,163,184,0.3)"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="rgba(148,163,184,0.3)"
              fontSize={11}
              domain={[0, 'dataMax + 50']}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="aqi"
              stroke="#6366f1"
              strokeWidth={2.5}
              fill="url(#forecastGradient)"
              dot={{ fill: '#6366f1', strokeWidth: 0, r: 3 }}
              activeDot={{ r: 6, fill: '#6366f1', stroke: 'rgba(99,102,241,0.3)', strokeWidth: 4 }}
              name="Predicted AQI"
            />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: 280, color: 'var(--color-text-muted)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div className="animate-spin" style={{
              width: 36, height: 36, margin: '0 auto 16px',
              border: '2px solid rgba(99,102,241,0.2)',
              borderTop: '2px solid #6366f1',
              borderRadius: '50%',
            }} />
            <p style={{ fontSize: '0.85rem' }}>Loading forecast data...</p>
          </div>
        </div>
      )}

      {/* Legend */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 8, marginTop: 20,
      }}>
        {[
          { label: 'Good', range: '0-50', color: '#22c55e' },
          { label: 'Moderate', range: '51-100', color: '#eab308' },
          { label: 'Unhealthy', range: '101+', color: '#ef4444' },
        ].map((item, i) => (
          <div key={i} style={{
            padding: '10px 12px', borderRadius: 10, textAlign: 'center',
            background: `${item.color}08`,
            border: `1px solid ${item.color}15`,
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: item.color }}>{item.label}</div>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', marginTop: 2 }}>{item.range}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastChart;
