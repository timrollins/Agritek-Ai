// components/Sidebar.js
import React from 'react';

function Sidebar({ currentPage, onPageChange }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'plant-guide', label: 'Plant Guide', icon: '🌿' },
    { id: 'schedule', label: 'My Schedule', icon: '📅' },
    { id: 'weather', label: 'Weather', icon: '☀️' },
  ];

  return (
    <nav className="sidebar">
      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.id}>
            <button
              className={`menu-item ${currentPage === item.id ? 'active' : ''}`}
              onClick={() => onPageChange(item.id)}
            >
              <span className="menu-icon">{item.icon}</span>
              <span className="menu-label">{item.label}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className="sidebar-footer">
        <p className="location-info">
          📍 Central Uganda
        </p>
        <p className="version">v1.0 - Hackathon</p>
      </div>
    </nav>
  );
}

export default Sidebar;