import React, { useState } from 'react';
import axios from 'axios';

const ActionImpactSimulator = ({ currentAqi, selectedWard }) => {
  const [source, setSource] = useState('Traffic');
  const [simulatedAqi, setSimulatedAqi] = useState(null);
  const [reductionPercent, setReductionPercent] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:5000/api/aqi/simulate', {
        currentAqi,
        source
      });
      setSimulatedAqi(res.data.simulatedAqi);
      setReductionPercent(res.data.reductionPercent);
    } catch (err) {
      console.error('Failed to simulate:', err);
    }
    setLoading(false);
  };

  return (
    <div className="chart-card">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
        <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text)' }}>
          Action Impact Simulator
        </h3>
        <span style={{ fontSize: '1.2rem' }}>🎮</span>
      </div>

      <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 16 }}>
        Simulate the impact of emission control policies on the current AQI of <strong>{selectedWard}</strong>.
      </p>

      <div style={{ padding: '16px', borderRadius: 14, background: 'rgba(99, 102, 241, 0.05)', border: '1px solid rgba(99, 102, 241, 0.1)', marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'end' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>Target Source to Control</label>
            <select 
              className="input-field" 
              style={{ padding: '10px 14px', fontSize: '0.85rem' }}
              value={source} 
              onChange={(e) => setSource(e.target.value)}
            >
              <option value="Traffic">Traffic (-20%)</option>
              <option value="Industrial">Industrial (-25%)</option>
              <option value="Construction">Construction (-15%)</option>
              <option value="Biomass Burning">Biomass Burning (-10%)</option>
            </select>
          </div>
          <button 
            className="btn-primary" 
            onClick={handleSimulate}
            disabled={loading}
            style={{ padding: '12px 24px', fontSize: '0.85rem' }}
          >
            {loading ? 'Simulating...' : 'Simulate'}
          </button>
        </div>
      </div>

      {simulatedAqi !== null && (
        <div style={{
          padding: '24px', borderRadius: 16, textAlign: 'center',
          background: 'rgba(6, 182, 212, 0.06)',
          border: '1px solid rgba(6, 182, 212, 0.12)',
        }}>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600, marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Simulated AQI Result
          </p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
            <div className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
              {Math.round(currentAqi)}
            </div>
            <span style={{ fontSize: '1.2rem', color: 'var(--color-text-muted)' }}>→</span>
            <div className="font-display" style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-accent)' }}>
              {simulatedAqi}
            </div>
          </div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--color-accent)', marginTop: 8 }}>
            Estimated Reduction: -{reductionPercent}%
          </p>
        </div>
      )}
    </div>
  );
};

export default ActionImpactSimulator;
