import React from 'react';

const Sidebar = ({ sidebarOpen }) => {
  const menuItems = [
    { name: 'Dashboard', icon: 'dashboard', active: true },
    { name: 'Analytics', icon: 'analytics', active: false },
    { name: 'Wards', icon: 'wards', active: false },
    { name: 'Reports', icon: 'reports', active: false },
    { name: 'Settings', icon: 'settings', active: false },
  ];

  const icons = {
    dashboard: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>,
    analytics: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
    wards: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>,
    reports: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>,
    settings: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
  };

  return (
    <div style={{
      position: 'fixed', left: 0, top: 0, bottom: 0,
      width: sidebarOpen ? 240 : 64,
      background: 'rgba(15, 23, 42, 0.95)',
      backdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(148, 163, 184, 0.06)',
      zIndex: 50,
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      {/* Logo */}
      <div style={{ padding: sidebarOpen ? '24px 20px' : '24px 14px', borderBottom: '1px solid rgba(148,163,184,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 36, height: 36, minWidth: 36,
            borderRadius: 10,
            background: 'var(--gradient-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 800, color: 'white',
          }}>A</div>
          {sidebarOpen && (
            <div style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
              <div className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-text)' }}>
                AirIntel-X
              </div>
              <div style={{ fontSize: '0.65rem', color: 'var(--color-text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                AQI Platform
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Menu */}
      <nav style={{ padding: sidebarOpen ? '16px 12px' : '16px 8px', flex: 1 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`sidebar-nav-item ${item.active ? 'active' : ''}`}
              style={{
                justifyContent: sidebarOpen ? 'flex-start' : 'center',
                padding: sidebarOpen ? '10px 14px' : '10px',
              }}
            >
              {icons[item.icon]}
              {sidebarOpen && <span>{item.name}</span>}
            </div>
          ))}
        </div>
      </nav>

      {/* Bottom */}
      <div style={{
        padding: sidebarOpen ? '16px 16px' : '16px 8px',
        borderTop: '1px solid rgba(148,163,184,0.06)',
      }}>
        <div style={{
          padding: sidebarOpen ? '12px 14px' : '12px 8px',
          borderRadius: 12,
          background: 'rgba(99, 102, 241, 0.06)',
          border: '1px solid rgba(99, 102, 241, 0.1)',
          textAlign: sidebarOpen ? 'left' : 'center',
        }}>
          {sidebarOpen ? (
            <>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary-light)', marginBottom: 2 }}>Pro Tip</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                Click on a ward to drill into its AQI data.
              </div>
            </>
          ) : (
            <span style={{ fontSize: '0.8rem' }}>💡</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
