import React from 'react';
import { Zap, CheckSquare, Info, Server } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab, apiStatus }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <a href="#home" className="brand-logo" onClick={(e) => { e.preventDefault(); setActiveTab('tasks'); }}>
          <div className="brand-icon-wrapper">
            <Zap size={22} />
          </div>
          <span>TaskFlow<span className="gradient-text">Pro</span></span>
        </a>

        <div className="nav-links">
          <button
            className={`nav-link ${activeTab === 'tasks' ? 'active' : ''}`}
            onClick={() => setActiveTab('tasks')}
          >
            <CheckSquare size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Tasks & Dashboard
          </button>

          <button
            className={`nav-link ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            <Info size={16} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Architecture & Info
          </button>

          <div className="api-status-badge">
            <Server size={14} style={{ color: 'var(--text-subtle)' }} />
            <span className={`status-dot ${apiStatus.online ? 'online' : 'offline'}`}></span>
            <span>{apiStatus.online ? 'MongoDB Online' : 'Connecting...'}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
