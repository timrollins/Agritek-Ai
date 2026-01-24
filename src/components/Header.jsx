// components/Header.js
import React from 'react';
import '../styles/Header.css';

function Header({ onLogout }) {
  return (
    <header className="header">
      <div className="logo">
        <h1>🌱 Agritek-Ai</h1>
        <p className="tagline">AI-Powered Farming Assistant</p>
      </div>
      <div className="user-actions">
        <button onClick={onLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;