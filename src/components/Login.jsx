// components/Login.js
import React, { useState } from 'react';
import '../styles/Login.css';

function Login({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    location: 'Central Uganda',
    farmSize: 'small',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // In real app, this would validate and send to Firebase
    console.log('Login/Register data:', formData);
    onLogin();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🌱 Agritek-ai</h1>
          <p>AI-Powered Agricultural Assistant for Small-Scale Farmers</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {isRegistering && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="farmer@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
              minLength="6"
            />
          </div>

          {isRegistering && (
            <>
              <div className="form-group">
                <label>Location in Central Uganda</label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                >
                  <option>Kampala</option>
                  <option>Wakiso</option>
                  <option>Mpigi</option>
                  <option>Mukono</option>
                  <option>Mityana</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Farm Size</label>
                <div className="farm-size-options">
                  {['small', 'medium', 'large'].map((size) => (
                    <label key={size} className="farm-size-label">
                      <input
                        type="radio"
                        name="farmSize"
                        value={size}
                        checked={formData.farmSize === size}
                        onChange={handleChange}
                      />
                      <span>{size.charAt(0).toUpperCase() + size.slice(1)} Scale</span>
                    </label>
                  ))}
                </div>
              </div>
            </>
          )}

          <button type="submit" className="login-btn">
            {isRegistering ? 'Create Account' : 'Login'}
          </button>
        </form>

        <div className="login-footer">
          <p>
            {isRegistering ? 'Already have an account?' : "Don't have an account?"}
            <button
              className="toggle-btn"
              onClick={() => setIsRegistering(!isRegistering)}
            >
              {isRegistering ? 'Login here' : 'Register here'}
            </button>
          </p>
          <p className="demo-info">
            For demo purposes: Use any email/password
          </p>
        </div>
      </div>

      <div className="login-features">
        <h3>Features for Ugandan Farmers:</h3>
        <ul>
          <li>🌦️ Localized weather forecasts</li>
          <li>📅 Personalized planting schedules</li>
          <li>🌱 Plant care & propagation guides</li>
          <li>📍 Central Uganda specific advice</li>
          <li>📱 Accessible on any device</li>
        </ul>
      </div>
    </div>
  );
}

export default Login;