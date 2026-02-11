import React from 'react';

const MainContent = () => {
    return (
        <main className="main-content">
            <header className="top-bar">
                <h1>Dashboard Overview</h1>
                <div className="user-profile">
                    <div className="avatar">JD</div>
                </div>
            </header>

            <div className="content-grid">
                <div className="card large-card">
                    <h2>Activity Graph</h2>
                    <div className="placeholder-graph"></div>
                </div>

                <div className="card small-card">
                    <h2>Stats</h2>
                    <div className="stat-value">24</div>
                    <div className="stat-label">Active Projects</div>
                </div>

                <div className="card small-card">
                    <h2>Efficiency</h2>
                    <div className="stat-value">98%</div>
                    <div className="stat-label">System Health</div>
                </div>

                <div className="card medium-card">
                    <h2>Recent Updates</h2>
                    <ul className="update-list">
                        <li>System maintenance scheduled for 2 AM.</li>
                        <li>New features deployed to production.</li>
                        <li>User 'Admin' updated settings.</li>
                    </ul>
                </div>
            </div>

            <style>{`
        .main-content {
          flex: 1;
          padding: 2rem;
          overflow-y: auto;
          background-color: transparent; /* Transparent to show body background */
        }

        .top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding-bottom: 1rem;
        }

        h1 {
          font-size: 1.75rem;
          font-weight: 600;
          color: var(--color-text-primary);
          margin: 0;
        }
        
        .avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: var(--color-bg-tertiary);
            color: var(--color-accent-sand);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            border: 2px solid var(--color-accent-olive);
        }

        .content-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .card {
          background-color: rgba(30, 30, 30, 0.5); /* Semi-transparent card */
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.05); /* Subtle border */
          border-radius: 12px;
          padding: 1.5rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.3);
          border-color: var(--color-accent-earth);
          background-color: rgba(30, 30, 30, 0.7); /* Slightly more opaque on hover */
        }

        .large-card {
          grid-column: 1 / -1;
          min-height: 300px;
        }
        
        .medium-card {
            grid-column: span 2;
        }
        
        h2 {
            margin-top: 0;
            font-size: 1.1rem;
            color: var(--color-accent-sand);
            margin-bottom: 1rem;
            font-weight: 500;
        }
        
        .placeholder-graph {
            height: 200px;
            background: linear-gradient(to right, rgba(200, 159, 129, 0.1), rgba(107, 112, 92, 0.1));
            border-radius: 8px;
            border: 1px dashed var(--color-border);
        }
        
        .stat-value {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--color-text-primary);
        }
        
        .stat-label {
            color: var(--color-text-secondary);
            font-size: 0.9rem;
        }
        
        .update-list {
            list-style: none;
            padding: 0;
            margin: 0;
        }
        
        .update-list li {
            padding: 0.5rem 0;
            border-bottom: 1px solid rgba(255,255,255,0.05);
            color: var(--color-text-secondary);
            font-size: 0.95rem;
        }
        
        .update-list li:last-child {
            border-bottom: none;
        }
        
        @media (max-width: 768px) {
            .medium-card {
                grid-column: span 1;
            }
        }
      `}</style>
        </main>
    );
};

export default MainContent;
