// components/Dashboard.js
import React, { useState } from 'react';
import '../styles/Dashboard.css';

function Dashboard({ userLocation, onLocationUpdate, onSelectPlant }) {
  const [locationInput, setLocationInput] = useState('Kampala');

  const recommendedPlants = [
    { id: 1, name: 'Matooke (Banana)', season: 'Rainy', days: 90, icon: '🍌' },
    { id: 2, name: 'Maize', season: 'Both', days: 75, icon: '🌽' },
    { id: 3, name: 'Beans', season: 'Both', days: 60, icon: '🫘' },
    { id: 4, name: 'Coffee', season: 'Rainy', days: 240, icon: '☕' },
  ];

  const tasks = [
    { id: 1, plant: 'Matooke', task: 'Watering', date: 'Today', priority: 'high' },
    { id: 2, plant: 'Maize', task: 'Weeding', date: 'Tomorrow', priority: 'medium' },
    { id: 3, plant: 'Beans', task: 'Fertilize', date: 'In 3 days', priority: 'low' },
  ];

  const handleLocationSubmit = (e) => {
    e.preventDefault();
    // In real app, this would geocode the location
    onLocationUpdate({ lat: userLocation.lat, lng: userLocation.lng });
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Welcome to Your Farm Dashboard</h2>
        <form onSubmit={handleLocationSubmit} className="location-form">
          <input
            type="text"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            placeholder="Enter your location in Central Uganda"
          />
          <button type="submit">Update Location</button>
        </form>
      </div>

      <div className="dashboard-grid">
        <div className="card">
          <h3>🌤️ Today's Weather</h3>
          <div className="weather-info">
            <div className="temp">26°C</div>
            <div className="condition">Partly Cloudy</div>
            <div className="rain-chance">30% chance of rain</div>
          </div>
          <button className="action-btn" onClick={() => onSelectPlant && onSelectPlant('weather')}>
            View Forecast
          </button>
        </div>

        <div className="card">
          <h3>🌱 Recommended Planting</h3>
          <div className="plant-list">
            {recommendedPlants.map((plant) => (
              <div key={plant.id} className="plant-item" onClick={() => onSelectPlant && onSelectPlant(plant.name)}>
                <span className="plant-icon">{plant.icon}</span>
                <div className="plant-details">
                  <strong>{plant.name}</strong>
                  <small>{plant.season} season • {plant.days} days</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>📅 Upcoming Tasks</h3>
          <div className="task-list">
            {tasks.map((task) => (
              <div key={task.id} className={`task-item priority-${task.priority}`}>
                <div className="task-main">
                  <strong>{task.task}</strong> for {task.plant}
                </div>
                <div className="task-date">{task.date}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>💡 Quick Tips</h3>
          <ul className="tips-list">
            <li>Water plants early morning or late evening</li>
            <li>Add mulch to retain soil moisture</li>
            <li>Check for pests regularly</li>
            <li>Rotate crops to maintain soil health</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;