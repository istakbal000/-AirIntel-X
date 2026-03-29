import React from 'react';

const LocationMap = ({ lat, lng, aqiColor, allWards = [] }) => {
  // Mapping coordinates to a relative grid for Delhi
  const minLat = 28.4;
  const maxLat = 28.9;
  const minLng = 76.8;
  const maxLng = 77.4;

  const getXY = (l, ln) => {
    const x = ((ln - minLng) / (maxLng - minLng)) * 100;
    const y = 100 - ((l - minLat) / (maxLat - minLat)) * 100;
    return { x, y };
  };

  const { x: activeX, y: activeY } = getXY(lat, lng);

  return (
    <div className="chart-card" style={{ height: '350px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ marginBottom: 16 }}>
        <h3 className="font-display" style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text)' }}>
          Geospatial Map
        </h3>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Monitoring {allWards.length} Stations in Delhi NCR</p>
      </div>
      
      <div style={{ 
        flex: 1, 
        background: 'rgba(15, 23, 42, 0.4)', 
        borderRadius: 12, 
        position: 'relative',
        overflow: 'hidden',
        border: '1px solid rgba(255, 255, 255, 0.03)',
        backgroundImage: `
          linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px'
      }}>
        {/* Schematic Delhi Boundary */}
        <svg viewBox="0 0 100 100" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.15 }}>
          <path 
            d="M30,20 Q40,10 60,15 T80,30 T85,60 T70,85 T40,90 T20,70 T15,40 Z" 
            fill="none" 
            stroke="#818cf8" 
            strokeWidth="0.5"
          />
        </svg>

        {/* Other Wards */}
        {allWards.map((ward, i) => {
          if (ward.lat === lat && ward.lng === lng) return null;
          const { x, y } = getXY(ward.lat, ward.lng);
          return (
            <div key={i} style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: 6, height: 6, borderRadius: '50%',
              background: 'rgba(148, 163, 184, 0.4)',
              transform: 'translate(-50%, -50%)',
              border: '1px solid rgba(255,255,255,0.1)'
            }} />
          );
        })}

        {/* Active Ward Location Pulse */}
        <div style={{
          position: 'absolute',
          left: `${activeX}%`,
          top: `${activeY}%`,
          transform: 'translate(-50%, -50%)',
          zIndex: 10
        }}>
          <div style={{
            width: 14, height: 14, borderRadius: '50%',
            background: aqiColor || '#818cf8',
            boxShadow: `0 0 20px ${aqiColor || '#818cf8'}`,
            position: 'relative',
            border: '2px solid white'
          }}>
            <div style={{
              position: 'absolute', top: -16, left: '50%', transform: 'translateX(-50%)',
              whiteSpace: 'nowrap', fontSize: '0.65rem', fontWeight: 800, color: 'white',
              background: 'rgba(15, 23, 42, 0.8)', padding: '2px 8px', borderRadius: 4,
              border: `1px solid ${aqiColor}40`
            }}>
              ACTIVE
            </div>
          </div>
          <div className="animate-pulse-glow" style={{
            position: 'absolute',
            left: -12, top: -12,
            width: 38, height: 38, borderRadius: '50%',
            border: `2px solid ${aqiColor || '#818cf8'}`,
            opacity: 0.5
          }} />
        </div>

        {/* Labels */}
        <div style={{ position: 'absolute', bottom: 10, left: 10, fontSize: '0.6rem', color: 'var(--color-text-muted)' }}>
          76.8°E, 28.4°N
        </div>
        <div style={{ position: 'absolute', top: 10, right: 10, fontSize: '0.6rem', color: 'var(--color-text-muted)' }}>
          77.4°E, 28.9°N
        </div>
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 15 }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: '50%', background: aqiColor }} />
          <span>Active Ward</span>
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'rgba(148, 163, 184, 0.4)' }} />
          <span>Nearby Stations</span>
        </div>
      </div>
    </div>
  );
};

export default LocationMap;
