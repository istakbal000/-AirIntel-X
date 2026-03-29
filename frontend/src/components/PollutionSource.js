import React from 'react';

const PollutionSource = ({ source, confidence }) => {
  const getSourceDetails = (source) => {
    switch (source) {
      case 'Traffic':
        return { icon: '🚗', color: '#6366f1', label: 'Traffic', description: 'Vehicle emissions detected as primary source', pollutants: ['NO₂', 'PM2.5', 'CO'], recommendations: ['Use public transport', 'Avoid peak hours', 'Consider carpooling'] };
      case 'Industrial':
        return { icon: '🏭', color: '#94a3b8', label: 'Industrial', description: 'Industrial emissions detected nearby', pollutants: ['SO₂', 'PM10', 'Heavy metals'], recommendations: ['Limit outdoor activities', 'Keep windows closed', 'Use air purifiers'] };
      case 'Construction':
        return { icon: '🏗️', color: '#f97316', label: 'Construction', description: 'Construction dust particles detected', pollutants: ['PM10', 'PM2.5', 'Dust'], recommendations: ['Wear masks outdoors', 'Avoid nearby areas', 'Keep indoor air clean'] };
      case 'Biomass Burning':
        return { icon: '🔥', color: '#ef4444', label: 'Biomass', description: 'Biomass burning activity detected', pollutants: ['PM2.5', 'CO', 'VOCs'], recommendations: ['Stay indoors', 'Use N95 masks', 'Report illegal burning'] };
      default:
        return { icon: '🌫️', color: '#6366f1', label: 'Mixed', description: 'Multiple pollution sources detected', pollutants: ['PM2.5', 'PM10', 'NO₂'], recommendations: ['Monitor AQI regularly', 'Limit outdoor exposure', 'Follow health guidelines'] };
    }
  };

  const details = getSourceDetails(source);
  const confidencePercent = Math.round((confidence || 0.85) * 100);

  return (
    <div className="chart-card">
      <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 20 }}>
        Pollution Source Analysis
      </h3>

      {/* Source Badge */}
      <div style={{
        padding: '20px', borderRadius: 14,
        background: `${details.color}0A`,
        border: `1px solid ${details.color}20`,
        marginBottom: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '2rem' }}>{details.icon}</span>
            <div>
              <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-text)' }}>{details.label}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{details.description}</div>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Confidence</div>
            <div className="font-display" style={{ fontSize: '1.5rem', fontWeight: 800, color: details.color }}>{confidencePercent}%</div>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{
          width: '100%', height: 6, borderRadius: 999,
          background: 'rgba(148,163,184,0.08)',
          overflow: 'hidden',
        }}>
          <div style={{
            width: `${confidencePercent}%`, height: '100%', borderRadius: 999,
            background: details.color,
            transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)',
          }} />
        </div>
      </div>

      {/* Pollutants */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Primary Pollutants</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {details.pollutants.map((p, i) => (
            <span key={i} style={{
              padding: '6px 14px', borderRadius: 999,
              background: `${details.color}0D`,
              border: `1px solid ${details.color}20`,
              fontSize: '0.78rem', fontWeight: 600, color: details.color,
            }}>{p}</span>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Recommendations</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {details.recommendations.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 20, height: 20, borderRadius: 6,
                background: 'rgba(34, 197, 94, 0.1)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.6rem', color: '#22c55e', flexShrink: 0,
              }}>✓</div>
              <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>{r}</span>
            </div>
          ))}
        </div>
      </div>

      {/* AI Note */}
      <div style={{
        padding: '14px 16px', borderRadius: 12,
        background: 'rgba(99, 102, 241, 0.06)',
        border: '1px solid rgba(99, 102, 241, 0.1)',
      }}>
        <p style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
          <span style={{ fontWeight: 600, color: 'var(--color-primary-light)' }}>AI Analysis:</span>{' '}
          Based on current pollutant patterns, our ML model has identified {source} as primary source with {confidencePercent}% confidence.
        </p>
      </div>
    </div>
  );
};

export default PollutionSource;
