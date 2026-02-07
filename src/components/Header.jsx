// components/Header.js
import React from 'react';
import '../styles/Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h1>🌱 Agritek-Ai</h1>
        <p className="tagline">AI-Powered Farming Assistant</p>
      </div>
    </header>
  );
}

export default Header;