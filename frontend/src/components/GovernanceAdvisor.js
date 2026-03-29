import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GovernanceAdvisor = ({ currentAqi, pollutionSource, wardName }) => {
  const [briefing, setBriefing] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (currentAqi && pollutionSource) {
      generateBriefing();
    }
    // eslint-disable-next-line
  }, [currentAqi, pollutionSource, wardName]);

  const generateBriefing = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem('airintel_token') || '';
      const response = await axios.post('http://127.0.0.1:5000/api/chat', {
        message: `Provide a quick strategic policy brief for ${wardName}. Summarize immediate actions and one long-term plan.`,
        aqi: currentAqi,
        source: pollutionSource
      }, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      setBriefing(response.data.reply);
    } catch (error) {
      console.error('Error generating briefing:', error);
      setBriefing('Governance engine standby. Please ensure Ollama (Llama 3) is active.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{
      padding: 24, borderRadius: 20,
      background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.08) 0%, rgba(99, 102, 241, 0.04) 100%)',
      border: '1px solid rgba(79, 70, 229, 0.2)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative background icon */}
      <div style={{
        position: 'absolute', top: -10, right: -10, fontSize: '4rem',
        opacity: 0.1, transform: 'rotate(15deg)', pointerEvents: 'none'
      }}>🛡️</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ 
            width: 36, height: 36, borderRadius: 10, background: '#4f46e5', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
          }}>
            🛡️
          </div>
          <div>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700, margin: 0, color: 'var(--color-text)' }}>
              Governance Intelligence Brief
            </h3>
            <p style={{ fontSize: '0.7rem', margin: 0, color: '#4f46e5', fontWeight: 600, textTransform: 'uppercase' }}>
              Strategic Advisor AI • Llama 3
            </p>
          </div>
        </div>
        <button 
          onClick={generateBriefing}
          disabled={isLoading}
          style={{
            background: 'none', border: '1px solid rgba(79, 70, 229, 0.3)', 
            padding: '4px 10px', borderRadius: 6, fontSize: '0.7rem',
            color: '#4f46e5', cursor: 'pointer', fontWeight: 600
          }}
        >
          {isLoading ? 'Regenerating...' : '🔄 Refresh Brief'}
        </button>
      </div>

      <div style={{
        background: 'rgba(255,255,255,0.4)', padding: 16, borderRadius: 12,
        minHeight: 120, border: '1px solid rgba(255,255,255,0.5)',
        fontSize: '0.88rem', color: 'var(--color-text)', lineHeight: 1.6,
        whiteSpace: 'pre-wrap'
      }}>
        {isLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ height: 14, background: 'rgba(79, 70, 229, 0.1)', borderRadius: 4, width: '90%' }} className="pulse"></div>
            <div style={{ height: 14, background: 'rgba(79, 70, 229, 0.1)', borderRadius: 4, width: '70%' }} className="pulse"></div>
            <div style={{ height: 14, background: 'rgba(79, 70, 229, 0.1)', borderRadius: 4, width: '85%' }} className="pulse"></div>
          </div>
        ) : briefing}
      </div>

      <div style={{ marginTop: 12, display: 'flex', gap: 12 }}>
        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <span>📍</span> Analysis for <strong>{wardName}</strong>
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
          <span>🔥</span> Primary Vector: <strong>{pollutionSource}</strong>
        </div>
      </div>
    </div>
  );
};

export default GovernanceAdvisor;
