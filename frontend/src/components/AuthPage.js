import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const AuthPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isSignup, setIsSignup] = useState(searchParams.get('mode') === 'signup');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [selectedRole, setSelectedRole] = useState('public');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsSignup(searchParams.get('mode') === 'signup');
  }, [searchParams]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all required fields');
      return;
    }

    if (isSignup && formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const endpoint = isSignup 
        ? 'http://127.0.0.1:5000/api/auth/register' 
        : 'http://127.0.0.1:5000/api/auth/login';
      
      const payload = isSignup 
        ? { name: formData.name, email: formData.email, password: formData.password, role: selectedRole }
        : { email: formData.email, password: formData.password };

      const response = await axios.post(endpoint, payload);
      
      const { token, user } = response.data;
      
      localStorage.setItem('airintel_user', JSON.stringify(user));
      localStorage.setItem('airintel_token', token);
      
      onLogin(user);
      setLoading(false);
      navigate('/dashboard');
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.error || 'Authentication failed. Please try again.');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--color-surface)',
      display: 'flex',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* India Gate Background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(/images/india_gate.png)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.25, filter: 'saturate(0.5)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 30% 50%, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.9) 70%)',
      }} />

      {/* Background orbs */}
      <div className="orb orb-primary" style={{ width: 600, height: 600, top: '-20%', right: '-10%' }} />
      <div className="orb orb-accent" style={{ width: 400, height: 400, bottom: '-10%', left: '-5%' }} />

      {/* Left Panel - Branding */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px',
        position: 'relative',
        zIndex: 2,
      }}
      className="hidden-mobile"
      >
        <div style={{ maxWidth: 480 }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 60 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: 'var(--gradient-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.3rem', fontWeight: 800, color: 'white',
            }}>A</div>
            <span className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700 }}>AirIntel-X</span>
          </div>

          <h1 className="font-display" style={{
            fontSize: '2.8rem', fontWeight: 800,
            lineHeight: 1.15, marginBottom: 20,
          }}>
            Monitor air quality{' '}
            <span className="gradient-text">intelligently</span>
          </h1>
          <p style={{
            color: 'var(--color-text-muted)',
            fontSize: '1.1rem', lineHeight: 1.8,
            marginBottom: 48,
          }}>
            Access real-time AQI data, AI-powered predictions, and pollution source analysis across all monitored wards.
          </p>

          {/* Trust indicators */}
          <div style={{ display: 'flex', gap: 32 }}>
            {[
              { icon: '🤖', text: 'AI-Powered' },
              { icon: '⚡', text: 'Real-time' },
              { icon: '🔒', text: 'Secure' }
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 24px',
        position: 'relative',
        zIndex: 2,
      }}>
        <div style={{
          width: '100%', maxWidth: 440,
          background: 'rgba(30, 41, 59, 0.5)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(148, 163, 184, 0.08)',
          borderRadius: 24,
          padding: '48px 40px',
        }}>
          {/* Back to home */}
          <button
            onClick={() => navigate('/')}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--color-text-muted)', fontSize: '0.85rem', fontWeight: 500,
              marginBottom: 32, padding: 0, fontFamily: 'Inter, sans-serif',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>

          <h2 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
            {isSignup ? 'Create Account' : 'Welcome Back'}
          </h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: 32, fontSize: '0.92rem' }}>
            {isSignup ? 'Start monitoring air quality today' : 'Sign in to your dashboard'}
          </p>

          {error && (
            <div style={{
              padding: '12px 16px',
              borderRadius: 12,
              background: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#fca5a5',
              fontSize: '0.85rem',
              marginBottom: 20,
            }}>{error}</div>
          )}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 8, color: 'var(--color-text-muted)' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="input-field"
                  autoComplete="name"
                />
              </div>
            )}

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 8, color: 'var(--color-text-muted)' }}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
                className="input-field"
                autoComplete="email"
                required
              />
            </div>

            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 8, color: 'var(--color-text-muted)' }}>Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input-field"
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                required
              />
            </div>

            {isSignup && (
              <div style={{ marginBottom: 18 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 8, color: 'var(--color-text-muted)' }}>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input-field"
                  autoComplete="new-password"
                  required
                />
              </div>
            )}

            {/* Role Selection - signup only */}
            {isSignup && (
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 10, color: 'var(--color-text-muted)' }}>Account Type</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {[
                    { role: 'public', icon: '🌱', title: 'Public', desc: 'Forecast, Health Advisory & Ward Ranking' },
                    { role: 'admin',  icon: '🛡️', title: 'Admin',  desc: 'Full access including AQI, Maps & Pollution Source' },
                  ].map(({ role, icon, title, desc }) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      style={{
                        padding: '14px 12px',
                        borderRadius: 12,
                        border: selectedRole === role
                          ? `2px solid ${role === 'admin' ? '#818cf8' : '#22c55e'}`
                          : '2px solid rgba(148,163,184,0.12)',
                        background: selectedRole === role
                          ? role === 'admin' ? 'rgba(129,140,248,0.1)' : 'rgba(34,197,94,0.08)'
                          : 'rgba(15,23,42,0.4)',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.2s',
                      }}
                    >
                      <div style={{ fontSize: '1.4rem', marginBottom: 6 }}>{icon}</div>
                      <div style={{ fontWeight: 700, fontSize: '0.88rem', color: selectedRole === role ? (role === 'admin' ? '#818cf8' : '#22c55e') : 'var(--color-text)', marginBottom: 4 }}>
                        {title}
                      </div>
                      <div style={{ fontSize: '0.73rem', color: 'var(--color-text-muted)', lineHeight: 1.4 }}>{desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              style={{
                width: '100%', padding: '16px',
                fontSize: '1rem', marginTop: 8,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
                opacity: loading ? 0.7 : 1,
              }}
            >
              {loading && (
                <div style={{
                  width: 18, height: 18,
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                }} className="animate-spin" />
              )}
              {loading ? (isSignup ? 'Creating Account...' : 'Signing In...') : (isSignup ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 28 }}>
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              {isSignup ? 'Already have an account? ' : "Don't have an account? "}
            </span>
            <button
              onClick={() => setIsSignup(!isSignup)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--color-primary-light)', fontWeight: 600,
                fontSize: '0.85rem', fontFamily: 'Inter, sans-serif',
              }}
            >
              {isSignup ? 'Sign In' : 'Create one'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default AuthPage;
