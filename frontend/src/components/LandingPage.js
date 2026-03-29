import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: '🌐',
      title: 'Real-time Monitoring',
      description: 'Live AQI data streamed via WebSockets with 10-minute update cycles across all monitored wards.',
      gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(99,102,241,0.05))'
    },
    {
      icon: '🤖',
      title: 'AI Predictions',
      description: 'LightGBM-powered 24-hour AQI forecasting with intelligent pollutant pattern recognition.',
      gradient: 'linear-gradient(135deg, rgba(6,182,212,0.15), rgba(6,182,212,0.05))'
    },
    {
      icon: '🔬',
      title: 'Source Detection',
      description: 'ML-driven classification of pollution sources: Traffic, Industrial, Construction & Biomass.',
      gradient: 'linear-gradient(135deg, rgba(168,85,247,0.15), rgba(168,85,247,0.05))'
    },
    {
      icon: '📊',
      title: 'Ward Rankings',
      description: 'Compare air quality across hyperlocal zones with intelligent scoring and trend analysis.',
      gradient: 'linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))'
    },
    {
      icon: '⚡',
      title: 'Low Latency',
      description: 'Redis caching, optimized MongoDB queries, and efficient data pipelines for instant responses.',
      gradient: 'linear-gradient(135deg, rgba(251,191,36,0.15), rgba(251,191,36,0.05))'
    },
    {
      icon: '🛡️',
      title: 'Health Alerts',
      description: 'Smart recommendations based on detected pollutants and predicted air quality trends.',
      gradient: 'linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.05))'
    }
  ];

  const stats = [
    { value: '5+', label: 'Wards Monitored' },
    { value: '24h', label: 'Forecast Range' },
    { value: '10min', label: 'Update Interval' },
    { value: '85%+', label: 'ML Accuracy' }
  ];

  return (
    <div style={{ background: 'var(--color-surface)', minHeight: '100vh' }}>
      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '16px 0',
        background: scrolled ? 'rgba(15, 23, 42, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(148,163,184,0.08)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'var(--gradient-primary)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '1.2rem', fontWeight: 800, color: 'white',
            }}>A</div>
            <span className="font-display" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-text)' }}>AirIntel-X</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button className="btn-secondary" onClick={() => navigate('/auth')} style={{ padding: '10px 24px', fontSize: '0.85rem' }}>Sign In</button>
            <button className="btn-primary" onClick={() => navigate('/auth?mode=signup')} style={{ padding: '10px 24px', fontSize: '0.85rem' }}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden',
      }}>
        {/* Taj Mahal Background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/taj_mahal.png)',
          backgroundSize: 'cover', backgroundPosition: 'center 40%',
          opacity: 0.35, filter: 'saturate(0.5)',
        }} />
        {/* Dark gradient overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(180deg, rgba(15,23,42,0.2) 0%, rgba(15,23,42,0.6) 60%, rgba(15,23,42,0.95) 100%)',
        }} />
        <div className="hero-grid" />

        {/* Orbs */}
        <div className="orb orb-primary" style={{ width: 500, height: 500, top: '-10%', right: '-5%' }} />
        <div className="orb orb-accent" style={{ width: 400, height: 400, bottom: '0%', left: '-5%' }} />
        <div className="orb" style={{ width: 250, height: 250, top: '40%', left: '50%', background: '#a855f7', filter: 'blur(100px)', opacity: 0.08, animation: 'orb-move 18s ease-in-out 3s infinite' }} />

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: 900, padding: '0 24px' }}>
          {/* Badge */}
          <div className="animate-slide-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 20px', borderRadius: 999,
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.2)',
            marginBottom: 32, fontSize: '0.85rem', color: 'var(--color-primary-light)', fontWeight: 500,
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} className="animate-pulse-glow" />
            AI-Powered Air Intelligence
          </div>

          {/* Title */}
          <h1 className="font-display animate-slide-up delay-100" style={{
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 800,
            lineHeight: 1.1, marginBottom: 24,
            color: 'var(--color-text)',
          }}>
            Breathe Smarter with{' '}
            <span className="gradient-text">Hyperlocal</span>{' '}
            AQI Intelligence
          </h1>

          {/* Subtitle */}
          <p className="animate-slide-up delay-200" style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            color: 'var(--color-text-muted)',
            maxWidth: 650, margin: '0 auto 48px', lineHeight: 1.7,
          }}>
            Monitor, predict, and understand air quality at the ward level. 
            Powered by machine learning, real-time data streams, and advanced pollution source fingerprinting.
          </p>

          {/* CTAs */}
          <div className="animate-slide-up delay-300" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => navigate('/auth?mode=signup')} style={{ padding: '16px 40px', fontSize: '1.05rem' }}>
              Launch Dashboard →
            </button>
            <button className="btn-secondary" onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })} style={{ padding: '16px 40px', fontSize: '1.05rem' }}>
              Explore Features
            </button>
          </div>

          {/* Stats */}
          <div className="animate-slide-up delay-400" style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 24, marginTop: 80, maxWidth: 700, margin: '80px auto 0',
          }}>
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div className="font-display gradient-text" style={{ fontSize: '2rem', fontWeight: 800 }}>{s.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ padding: '120px 24px', position: 'relative', overflow: 'hidden' }}>
        {/* India Gate Background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/india_gate.png)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          opacity: 0.25, filter: 'saturate(0.5)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.4) 0%, rgba(15,23,42,0.95) 80%)',
        }} />
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <div style={{
              display: 'inline-block', padding: '6px 16px', borderRadius: 999,
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.2)',
              fontSize: '0.8rem', color: 'var(--color-accent-light)', fontWeight: 600,
              marginBottom: 20, textTransform: 'uppercase', letterSpacing: '0.05em',
            }}>Platform Capabilities</div>
            <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 16 }}>
              Everything You Need to <span className="gradient-text">Monitor Air</span>
            </h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: 550, margin: '0 auto', lineHeight: 1.7 }}>
              A comprehensive suite of tools combining real-time data, machine learning, and actionable insights.
            </p>
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: 24,
          }}>
            {features.map((f, i) => (
              <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon" style={{ background: f.gradient }}>{f.icon}</div>
                <h3 className="font-display" style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>{f.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.7, fontSize: '0.92rem' }}>{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHITECTURE PREVIEW */}
      <section style={{ padding: '100px 24px', position: 'relative' }}>
        <div className="orb orb-primary" style={{ width: 300, height: 300, top: '20%', right: '10%' }} />
        <div style={{
          maxWidth: 900, margin: '0 auto', textAlign: 'center',
          background: 'rgba(30, 41, 59, 0.4)', backdropFilter: 'blur(16px)',
          border: '1px solid rgba(148,163,184,0.06)', borderRadius: 24, padding: '60px 48px',
        }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 800, marginBottom: 16 }}>
            Built on a <span className="gradient-text">Microservice</span> Architecture
          </h2>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: 500, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Three independent services working in harmony—React frontend, Node.js backend, and Python ML engine.
          </p>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}>
            {[
              { name: 'React Frontend', port: ':3000', icon: '⚛️', desc: 'Dashboard & Visualizations' },
              { name: 'Node.js Backend', port: ':5000', icon: '🟢', desc: 'APIs, WebSockets & Cron' },
              { name: 'Python ML Service', port: ':8000', icon: '🐍', desc: 'Predictions & Detection' },
            ].map((s, i) => (
              <div key={i} style={{
                padding: 24, borderRadius: 16,
                background: 'rgba(15, 23, 42, 0.5)',
                border: '1px solid rgba(148,163,184,0.06)',
              }}>
                <div style={{ fontSize: '2rem', marginBottom: 12 }}>{s.icon}</div>
                <div className="font-display" style={{ fontWeight: 700, marginBottom: 4, fontSize: '0.95rem' }}>{s.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-primary-light)', fontFamily: 'monospace', marginBottom: 8 }}>{s.port}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '100px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Qutub Minar Background */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(/images/qutub_minar.png)',
          backgroundSize: 'cover', backgroundPosition: 'center 30%',
          opacity: 0.3, filter: 'saturate(0.5)',
        }} />
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(15,23,42,0.3) 0%, rgba(15,23,42,0.9) 75%)',
        }} />
        <h2 className="font-display" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, marginBottom: 16, position: 'relative', zIndex: 2 }}>
          Ready to <span className="gradient-text">Start Monitoring</span>?
        </h2>
        <p style={{ color: 'var(--color-text-muted)', maxWidth: 500, margin: '0 auto 40px', lineHeight: 1.7, position: 'relative', zIndex: 2 }}>
          Create your account and access the real-time AQI intelligence dashboard in seconds.
        </p>
        <button className="btn-primary" onClick={() => navigate('/auth?mode=signup')} style={{ padding: '18px 48px', fontSize: '1.1rem', position: 'relative', zIndex: 2 }}>
          Create Free Account →
        </button>
      </section>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid rgba(148,163,184,0.06)',
        padding: '40px 24px', textAlign: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 12 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '0.85rem', fontWeight: 800, color: 'white'
          }}>A</div>
          <span className="font-display" style={{ fontWeight: 700, fontSize: '1rem' }}>AirIntel-X</span>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>© 2026 AirIntel-X. Hyperlocal AQI Intelligence Platform.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
