import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import io from 'socket.io-client';
import axios from 'axios';

import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import AQICard from './components/AQICard';
import ForecastChart from './components/ForecastChart';
import WardRanking from './components/WardRanking';
import PollutionSource from './components/PollutionSource';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LocationMap from './components/LocationMap';
import HealthAdvisory from './components/HealthAdvisory';
import ActionImpactSimulator from './components/ActionImpactSimulator';
import AIAssistant from './components/AIAssistant';

const socket = io('http://127.0.0.1:5000');

// ===== Protected Route =====
const ProtectedRoute = ({ user, children }) => {
  if (!user) return <Navigate to="/auth" replace />;
  return children;
};

// ===== Dashboard Page =====
const DashboardPage = ({ user, onUpdateProfile, onLogout }) => {
  const [aqiData, setAqiData] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [wardRanking, setWardRanking] = useState([]);
  const [selectedWard, setSelectedWard] = useState('Ward 1 - Downtown');
  const [liveUpdate, setLiveUpdate] = useState(null);
  const [isConnected, setIsConnected] = useState(socket.connected);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [smartAlert, setSmartAlert] = useState(null);

  // Role helper - admin & officer get full access
  const isAdmin = user?.role === 'admin' || user?.role === 'officer';

  useEffect(() => {
    setIsConnected(socket.connected);
    if (socket.connected && user?._id) socket.emit('register', user._id);

    socket.on('connect', () => {
      setIsConnected(true);
      if (user?._id) socket.emit('register', user._id);
    });
    socket.on('disconnect', () => setIsConnected(false));
    socket.on('aqi-update', (data) => {
      setLiveUpdate(data);
      fetchCurrentData();
    });
    socket.on('smart-alert', (data) => {
      setSmartAlert(data);
      setTimeout(() => setSmartAlert(null), 10000);
    });
    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('aqi-update');
      socket.off('smart-alert');
    };
    // eslint-disable-next-line
  }, [user?._id]);

  useEffect(() => {
    fetchCurrentData();
    fetchForecast();
    fetchWardRanking();
    const interval = setInterval(() => {
      fetchCurrentData();
      fetchWardRanking();
    }, 30000);
    return () => clearInterval(interval);
    // eslint-disable-next-line
  }, [selectedWard]);

  const fetchCurrentData = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5000/api/aqi/current');
      setAqiData(response.data);
    } catch (error) {
      console.error('Error fetching AQI data:', error);
    }
  };

  const fetchForecast = async () => {
    try {
      const response = await axios.get(`http://127.0.0.1:5000/api/aqi/forecast?ward=${selectedWard}`);
      setForecast(response.data);
    } catch (error) {
      console.error('Error fetching forecast:', error);
    }
  };

  const fetchWardRanking = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:5000/api/wards/ranking');
      setWardRanking(response.data);
    } catch (error) {
      console.error('Error fetching ward ranking:', error);
    }
  };

  const getCurrentWardData = () => aqiData.find(data => data.ward === selectedWard) || aqiData[0] || {};

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#22c55e';
    if (aqi <= 100) return '#eab308';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#a855f7';
    return '#be123c';
  };

  const getAQIBgColor = (aqi) => getAQIColor(aqi);

  const getAQILevel = (aqi) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy (S)';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  const currentWardData = getCurrentWardData();

  const statCards = [
    {
      title: 'Current AQI',
      value: Math.round(currentWardData.aqi || 0),
      label: getAQILevel(currentWardData.aqi || 0),
      color: getAQIColor(currentWardData.aqi || 0),
      icon: '🌍',
    },
    {
      title: 'Predicted AQI',
      value: Math.round(currentWardData.predictedAqi || 0),
      label: 'AI Forecast',
      color: '#818cf8',
      icon: '🤖',
    },
    {
      title: 'PM2.5',
      value: (currentWardData.pm25 || 0).toFixed(1),
      label: 'μg/m³',
      color: '#a855f7',
      icon: '🔬',
    },
    {
      title: 'Active Wards',
      value: wardRanking.length || 5,
      label: 'Monitoring',
      color: '#22c55e',
      icon: '📡',
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-surface)', position: 'relative' }}>
      {/* Background glow */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: '50vh',
        background: 'var(--gradient-glow)',
        pointerEvents: 'none', zIndex: 0,
      }} />

      <Sidebar sidebarOpen={sidebarOpen} />

      <div style={{
        marginLeft: sidebarOpen ? 240 : 64,
        transition: 'margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative', zIndex: 1,
      }}>
        <Header
          isConnected={isConnected}
          user={user}
          onLogout={onLogout}
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
        />

        {/* Smart Alert Banner */}
        {smartAlert && (
          <div className="animate-slide-up" style={{
            margin: '20px 32px 0', padding: '16px 20px', borderRadius: 12,
            background: 'rgba(239, 68, 68, 0.15)',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'space-between'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ fontSize: '1.5rem' }}>🚨</div>
              <div>
                <div style={{ fontWeight: 700, color: '#fca5a5', fontSize: '0.95rem' }}>Smart AQI Alert Triggered</div>
                <div style={{ color: 'var(--color-text)', fontSize: '0.85rem', marginTop: 2 }}>{smartAlert.message}</div>
              </div>
            </div>
            <button onClick={() => setSmartAlert(null)} style={{ background: 'none', border: 'none', color: '#fca5a5', cursor: 'pointer' }}>✕</button>
          </div>
        )}

        {/* Role Badge */}
        <div style={{ padding: '12px 32px 0', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 14px', borderRadius: 999, fontSize: '0.75rem', fontWeight: 600,
            background: isAdmin ? 'rgba(129,140,248,0.15)' : 'rgba(34,197,94,0.1)',
            border: isAdmin ? '1px solid rgba(129,140,248,0.3)' : '1px solid rgba(34,197,94,0.2)',
            color: isAdmin ? '#818cf8' : '#22c55e',
          }}>
            {isAdmin ? '🛡️ Admin / Officer View' : '🌱 Public View'}
          </span>
          {!isAdmin && (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '4px 14px', borderRadius: 999, fontSize: '0.75rem',
              color: 'var(--color-text-muted)',
              background: 'rgba(148,163,184,0.06)',
              border: '1px solid rgba(148,163,184,0.1)',
            }}>
              ℹ️ Some features require Admin access
            </span>
          )}
        </div>

        <main style={{ padding: '20px 32px 40px' }}>
          {/* Title */}
          <div style={{ marginBottom: 32 }}>
            <h1 className="font-display" style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--color-text)', marginBottom: 6 }}>
              Dashboard
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)' }}>
              Real-time air quality monitoring and AI-powered insights
            </p>
          </div>

          {/* Stat Cards — Admin only */}
          {isAdmin && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 20,
              marginBottom: 28,
            }}>
              {statCards.map((card, i) => (
                <div key={i} className="stat-card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                    <div>
                      <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>
                        {card.title}
                      </p>
                      <div className="font-display" style={{ fontSize: '2.2rem', fontWeight: 800, color: card.color, lineHeight: 1 }}>
                        {card.value}
                      </div>
                    </div>
                    <div style={{
                      width: 44, height: 44, borderRadius: 12,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      background: `${card.color}12`,
                      fontSize: '1.3rem',
                    }}>
                      {card.icon}
                    </div>
                  </div>
                  <div style={{ marginTop: 12, fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                    {card.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ===== PUBLIC VIEW ===== */}
          {!isAdmin && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

              {/* Current AQI Banner for public users */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 20,
                padding: '20px 24px', borderRadius: 16,
                background: `linear-gradient(135deg, ${getAQIColor(currentWardData.aqi || 0)}18, ${getAQIColor(currentWardData.aqi || 0)}08)`,
                border: `1px solid ${getAQIColor(currentWardData.aqi || 0)}30`,
              }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: `${getAQIColor(currentWardData.aqi || 0)}20`,
                  border: `3px solid ${getAQIColor(currentWardData.aqi || 0)}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <span className="font-display" style={{ fontSize: '1.5rem', fontWeight: 900, color: getAQIColor(currentWardData.aqi || 0) }}>
                    {Math.round(currentWardData.aqi || 0)}
                  </span>
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--color-text)', marginBottom: 4 }}>
                    Current AQI — {selectedWard}
                  </div>
                  <div style={{
                    display: 'inline-block',
                    padding: '3px 12px', borderRadius: 999, fontSize: '0.8rem', fontWeight: 700,
                    background: `${getAQIColor(currentWardData.aqi || 0)}20`,
                    color: getAQIColor(currentWardData.aqi || 0),
                    marginBottom: 4,
                  }}>
                    {getAQILevel(currentWardData.aqi || 0)}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    PM2.5: {(currentWardData.pm25 || 0).toFixed(1)} μg/m³ &nbsp;·&nbsp; Updated live
                  </div>
                </div>
              </div>

              {/* Main public grid: Forecast + Ward Ranking */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
                {/* Left: Forecast + Health Advisory */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <ForecastChart forecast={forecast} />
                  <HealthAdvisory
                    currentAqi={currentWardData.aqi || 0}
                    user={user}
                    onUpdateProfile={onUpdateProfile}
                  />
                </div>
                {/* Right: Ward Ranking */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                  <WardRanking
                    ranking={wardRanking}
                    selectedWard={selectedWard}
                    onSelectWard={setSelectedWard}
                    getAQIColor={getAQIColor}
                    getAQILevel={getAQILevel}
                  />
                </div>
              </div>
            </div>
          )}

          {/* ===== ADMIN / OFFICER VIEW ===== */}
          {isAdmin && (
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
              {/* Left column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <AQICard
                  data={currentWardData}
                  liveUpdate={liveUpdate}
                  getAQIColor={getAQIColor}
                  getAQIBgColor={getAQIBgColor}
                  getAQILevel={getAQILevel}
                  selectedWard={selectedWard}
                />
                <ForecastChart forecast={forecast} />
                <ActionImpactSimulator
                  currentAqi={currentWardData.aqi || 0}
                  selectedWard={selectedWard}
                />
              </div>

              {/* Right column */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <LocationMap
                  lat={currentWardData.lat || 28.6139}
                  lng={currentWardData.lng || 77.2090}
                  aqiColor={getAQIColor(currentWardData.aqi || 0)}
                  allWards={aqiData}
                />
                <WardRanking
                  ranking={wardRanking}
                  selectedWard={selectedWard}
                  onSelectWard={setSelectedWard}
                  getAQIColor={getAQIColor}
                  getAQILevel={getAQILevel}
                />
                <PollutionSource
                  source={currentWardData.pollutionSource}
                  confidence={0.85}
                />
                {/* Technical Insights: admin-only */}
                <div style={{
                  padding: 20, borderRadius: 16,
                  background: 'rgba(129,140,248,0.06)',
                  border: '1px solid rgba(129,140,248,0.15)',
                }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 14, color: '#818cf8', display: 'flex', alignItems: 'center', gap: 8 }}>
                    🧠 Technical Insights
                    <span style={{ fontSize: '0.7rem', background: 'rgba(129,140,248,0.15)', padding: '2px 8px', borderRadius: 999 }}>Admin Only</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      { label: 'NO₂', value: `${(currentWardData.no2 || 0).toFixed(1)} μg/m³` },
                      { label: 'SO₂', value: `${(currentWardData.so2 || 0).toFixed(1)} μg/m³` },
                      { label: 'CO',  value: `${(currentWardData.co  || 0).toFixed(2)} mg/m³` },
                      { label: 'O₃',  value: `${(currentWardData.o3  || 0).toFixed(1)} μg/m³` },
                    ].map((item, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>{item.label}</span>
                        <span style={{ fontWeight: 600, color: 'var(--color-text)', fontFamily: 'monospace' }}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* AI Chat Assistant — fixed floating button with full AQI context */}
      {isAdmin && (
        <AIAssistant
          currentAqi={currentWardData.aqi || 0}
          pollutionSource={currentWardData.pollutionSource || 'Unknown'}
          user={user}
        />
      )}
    </div>
  );
};

// ===== Main App =====
function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('airintel_user');
    const savedToken = localStorage.getItem('airintel_token');
    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData) => setUser(userData);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('airintel_user');
    localStorage.removeItem('airintel_token');
  };

  const handleUpdateProfile = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('airintel_user', JSON.stringify(updatedUser));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={
          user ? <Navigate to="/dashboard" replace /> : <AuthPage onLogin={handleLogin} />
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute user={user}>
            <DashboardPage user={user} onUpdateProfile={handleUpdateProfile} onLogout={handleLogout} />
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
