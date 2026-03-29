import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HealthAdvisory = ({ currentAqi, user, onUpdateProfile }) => {
  const [advisory, setAdvisory] = useState('');
  const [profile, setProfile] = useState(user?.healthProfile || 'Normal');
  const [threshold, setThreshold] = useState(user?.aqiThreshold || 150);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchAdvisory = async () => {
      try {
        const res = await axios.post('http://127.0.0.1:5000/api/aqi/advisory', {
          aqi: currentAqi,
          profile: profile
        });
        setAdvisory(res.data.advisory);
      } catch (err) {
        console.error('Failed to get advisory:', err);
      }
    };
    if (currentAqi > 0) fetchAdvisory();
  }, [currentAqi, profile]);

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      const res = await axios.put('http://127.0.0.1:5000/api/auth/profile', {
        userId: user._id, // make sure we have user._id
        healthProfile: profile,
        aqiThreshold: threshold
      });
      // Updating user context in App.js
      if (onUpdateProfile) {
        onUpdateProfile(res.data.user);
      }
    } catch (err) {
      console.error('Failed to update profile:', err);
    }
    setLoading(false);
  };

  return (
    <div className="chart-card">
      <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-text)', marginBottom: 20 }}>
        Personalized Health Advisory
      </h3>

      <div style={{
        padding: '16px', borderRadius: 14,
        background: 'rgba(34, 197, 94, 0.05)',
        border: '1px solid rgba(34, 197, 94, 0.1)',
        marginBottom: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
          <div style={{ fontSize: '1.8rem' }}>🩺</div>
          <div>
            <div style={{ fontSize: '0.9rem', color: 'var(--color-text)', marginBottom: 4, lineHeight: 1.5 }}>
              {advisory || 'Loading advisory...'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 6 }}>Health Profile</label>
          <select 
            className="input-field" 
            style={{ padding: '10px 14px', fontSize: '0.85rem' }}
            value={profile} 
            onChange={(e) => setProfile(e.target.value)}
          >
            <option value="Normal">Normal</option>
            <option value="Asthma">Asthma</option>
            <option value="Heart Patient">Heart Patient</option>
          </select>
        </div>
        
        <div style={{ flex: 1 }}>
          <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 6 }}>Alert Threshold (AQI)</label>
          <input 
            type="number" 
            className="input-field" 
            style={{ padding: '10px 14px', fontSize: '0.85rem' }}
            value={threshold} 
            onChange={(e) => setThreshold(Number(e.target.value))}
          />
        </div>
      </div>

      <button 
        className="btn-primary" 
        onClick={handleSaveSettings}
        disabled={loading}
        style={{ width: '100%', padding: '10px', fontSize: '0.85rem' }}
      >
        {loading ? 'Saving...' : 'Save Preferences'}
      </button>

      <div style={{ marginTop: 12, fontSize: '0.7rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
        You will receive real-time alerts if predicted AQI exceeds {threshold}.
      </div>
    </div>
  );
};

export default HealthAdvisory;
