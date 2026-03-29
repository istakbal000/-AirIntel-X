import React from 'react';

const WardRanking = ({ ranking, selectedWard, onSelectWard, getAQIColor, getAQILevel }) => {

  const getSourceIcon = (source) => {
    switch (source) {
      case 'Traffic': return '🚗';
      case 'Industrial': return '🏭';
      case 'Construction': return '🏗️';
      case 'Biomass Burning': return '🔥';
      default: return '🌫️';
    }
  };

  const getColor = (aqi) => {
    if (aqi <= 50) return '#22c55e';
    if (aqi <= 100) return '#eab308';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#a855f7';
    return '#be123c';
  };

  const getRankBadge = (index) => {
    if (index === 0) return { bg: 'rgba(234,179,8,0.1)', border: 'rgba(234,179,8,0.2)', text: '#eab308' };
    if (index === 1) return { bg: 'rgba(148,163,184,0.1)', border: 'rgba(148,163,184,0.2)', text: '#94a3b8' };
    if (index === 2) return { bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.2)', text: '#f97316' };
    return { bg: 'rgba(148,163,184,0.05)', border: 'rgba(148,163,184,0.1)', text: 'var(--color-text-muted)' };
  };

  return (
    <div className="chart-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text)' }}>
          Ward Rankings
        </h3>
        <span style={{
          padding: '4px 12px', borderRadius: 999,
          background: 'rgba(148,163,184,0.08)',
          border: '1px solid rgba(148,163,184,0.1)',
          fontSize: '0.7rem', color: 'var(--color-text-muted)', fontWeight: 600,
        }}>
          {ranking.length} Wards
        </span>
      </div>

      {ranking.length > 0 ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {ranking.map((ward, index) => {
            const badge = getRankBadge(index);
            const color = getColor(ward.aqi);
            const isSelected = selectedWard === ward.ward;
            return (
              <div
                key={ward.ward}
                className="ward-item"
                style={{
                  background: isSelected ? 'rgba(99, 102, 241, 0.08)' : 'transparent',
                  borderColor: isSelected ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                }}
                onClick={() => onSelectWard(ward.ward)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: 8,
                      background: badge.bg, border: `1px solid ${badge.border}`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.7rem', fontWeight: 700, color: badge.text,
                    }}>
                      {index < 3 ? ['🥇', '🥈', '🥉'][index] : index + 1}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text)' }}>{ward.ward}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                        <span style={{ fontSize: '0.7rem' }}>{getSourceIcon(ward.pollutionSource)}</span>
                        <span style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>{ward.pollutionSource}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div className="font-display" style={{ fontSize: '1.3rem', fontWeight: 800, color }}>{Math.round(ward.aqi)}</div>
                    <div style={{ fontSize: '0.62rem', fontWeight: 600, color, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                      {getAQILevel(ward.aqi)}
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div style={{
                  width: '100%', height: 4, borderRadius: 999,
                  background: 'rgba(148,163,184,0.06)',
                  marginTop: 10, overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${Math.min((ward.aqi / 300) * 100, 100)}%`,
                    height: '100%', borderRadius: 999,
                    background: color,
                    transition: 'width 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          height: 200, color: 'var(--color-text-muted)',
        }}>
          <div style={{ textAlign: 'center' }}>
            <div className="animate-spin" style={{
              width: 36, height: 36, margin: '0 auto 16px',
              border: '2px solid rgba(99,102,241,0.2)',
              borderTop: '2px solid #6366f1',
              borderRadius: '50%',
            }} />
            <p style={{ fontSize: '0.85rem' }}>Loading rankings...</p>
          </div>
        </div>
      )}

      {/* Tip */}
      <div style={{
        padding: '12px 14px', borderRadius: 10,
        background: 'rgba(99, 102, 241, 0.06)',
        border: '1px solid rgba(99, 102, 241, 0.1)',
        marginTop: 16,
      }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
          <span style={{ fontWeight: 600, color: 'var(--color-primary-light)' }}>Tip:</span>{' '}
          Click on any ward to view detailed AQI data and forecasts.
        </p>
      </div>
    </div>
  );
};

export default WardRanking;
