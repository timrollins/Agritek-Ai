// components/Sidebar.js
import React from 'react';
import '../styles/Sidebar.css';

function Sidebar({ currentPage, onPageChange }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'plant-guide', label: 'Plant Guide', icon: '🌿' },
    { id: 'crop-identifier', label: 'Crop Identifier', icon: '🌾' },
    { id: 'schedule', label: 'My Schedule', icon: '📅' },
    { id: 'weather', label: 'Weather', icon: '☀️' },
    { id: 'plant-advisor', label: 'Plant Advisor', icon: '🤖' },
    { id: 'plant-needs', label: 'Plant Needs', icon: '💧' },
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
        <p className="version">Agritek-Ai</p>
      </div>
    </nav>
  );
}

export default Sidebar;