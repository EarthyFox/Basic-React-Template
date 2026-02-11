import React, { useState } from 'react';

const Sidebar = () => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '⊞' },
    { id: 'project-manager', label: 'Projects', icon: '📂' },
    { id: 'analytics', label: 'Analytics', icon: '📈' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'profile', label: 'Profile', icon: '👤' },
  ];

  const [active, setActive] = useState('dashboard');

  return (
    <aside className="sidebar">
      <div className="logo-area">
        <div className="logo-icon">V</div>
        <span className="logo-text">Vision</span>
      </div>

      <nav className="nav-menu">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => setActive(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item logout">
          <span className="nav-icon">⏻</span>
          <span className="nav-label">Logout</span>
        </button>
      </div>

      <style>{`
        .sidebar {
          width: 260px;
          background-color: rgba(30, 30, 30, 0.65); /* Semi-transparent */
          backdrop-filter: blur(12px); /* Glass effect */
          -webkit-backdrop-filter: blur(12px);
          border-right: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          padding: 1.5rem;
          height: 100%;
          transition: width 0.3s ease;
        }

        .logo-area {
          margin-bottom: 3rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: var(--color-accent-clay);
          font-weight: 700;
          font-size: 1.25rem;
          letter-spacing: 0.05em;
        }
        
        .logo-icon {
            width: 32px;
            height: 32px;
            background: linear-gradient(135deg, var(--color-accent-earth), var(--color-accent-olive));
            color: #121212;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 8px;
            font-weight: bold;
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          background: transparent;
          border: none;
          color: var(--color-text-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          font-family: inherit;
          font-size: 0.95rem;
        }

        .nav-item:hover {
          background-color: rgba(255, 255, 255, 0.03);
          color: var(--color-accent-sand);
          transform: translateX(4px);
        }

        .nav-item.active {
          background-color: rgba(141, 123, 104, 0.15); /* Low opacity earth tone */
          color: var(--color-accent-clay);
          border-left: 3px solid var(--color-accent-clay);
        }

        .nav-icon {
          font-size: 1.2rem;
          width: 24px;
          display: flex;
          justify-content: center;
        }
        
        .sidebar-footer {
          margin-top: auto;
          border-top: 1px solid var(--color-border);
          padding-top: 1rem;
        }
        
        .logout:hover {
             color: #ff6b6b; /* Subtle warning color */
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
