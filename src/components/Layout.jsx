import React from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';

const Layout = () => {
  return (
    <div className="layout-container">
      <Sidebar />
      <MainContent />
      <style>{`
        .layout-container {
          display: flex;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          /* background-color: var(--color-bg-primary); REMOVED to show body background */
          color: var(--color-text-primary);
        }
      `}</style>
    </div>
  );
};

export default Layout;
