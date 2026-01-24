// components/PlantGuide.js
import React, { useState } from 'react';
import '../styles/PlantGuide.css';

function PlantGuide({ onSelectPlant, selectedPlant }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const plants = [
    {
      id: 1,
      name: 'Matooke (Banana)',
      type: 'fruit',
      icon: '🍌',
      water: 'Regular, keep soil moist',
      sun: 'Full sun to partial shade',
      propagation: 'Suckers or tissue culture',
      harvest: '9-12 months after planting',
      tips: 'Plant during rainy season, add mulch around base'
    },
    {
      id: 2,
      name: 'Maize',
      type: 'grain',
      icon: '🌽',
      water: 'Moderate, more during flowering',
      sun: 'Full sun',
      propagation: 'Seeds',
      harvest: '75-90 days',
      tips: 'Plant in rows, space 30cm apart'
    },
    {
      id: 3,
      name: 'Beans',
      type: 'legume',
      icon: '🫘',
      water: 'Regular, avoid waterlogging',
      sun: 'Full sun',
      propagation: 'Seeds',
      harvest: '55-65 days',
      tips: 'Fix nitrogen in soil, good for rotation'
    },
    {
      id: 4,
      name: 'Coffee',
      type: 'cash',
      icon: '☕',
      water: 'Regular, consistent moisture',
      sun: 'Partial shade',
      propagation: 'Seeds or cuttings',
      harvest: '3-4 years after planting',
      tips: 'Plant under shade trees, well-drained soil'
    },
    {
      id: 5,
      name: 'Cassava',
      type: 'root',
      icon: '🌿',
      water: 'Drought tolerant',
      sun: 'Full sun',
      propagation: 'Stem cuttings',
      harvest: '8-24 months',
      tips: 'Plant at 45° angle, well-drained soil'
    },
    {
      id: 6,
      name: 'Moringa',
      type: 'herb',
      icon: '🌱',
      water: 'Minimal once established',
      sun: 'Full sun',
      propagation: 'Seeds or cuttings',
      harvest: 'Leaves: 8 months, Pods: 1 year',
      tips: 'Fast growing, highly nutritious leaves'
    }
  ];

  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || plant.type === filterType;
    return matchesSearch && matchesType;
  });

  const selectedPlantData = selectedPlant 
    ? plants.find(p => p.name === selectedPlant)
    : null;

  return (
    <div className="plant-guide">
      <div className="guide-header">
        <h2>Plant Care Guide</h2>
        <p>Find information about propagation and care for plants in Central Uganda</p>
        
        <div className="search-filters">
          <input
            type="text"
            placeholder="Search plants (e.g., Matooke, Beans, Moringa)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          
          <div className="filter-buttons">
            {['all', 'fruit', 'grain', 'legume', 'cash', 'root', 'herb'].map(type => (
              <button
                key={type}
                className={`filter-btn ${filterType === type ? 'active' : ''}`}
                onClick={() => setFilterType(type)}
              >
                {type === 'all' ? 'All Plants' : type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedPlantData && (
        <div className="selected-plant-detail">
          <h3>
            <span className="plant-icon-large">{selectedPlantData.icon}</span>
            {selectedPlantData.name}
          </h3>
          <div className="plant-detail-grid">
            <div className="detail-card">
              <h4>💧 Watering</h4>
              <p>{selectedPlantData.water}</p>
            </div>
            <div className="detail-card">
              <h4>☀️ Sunlight</h4>
              <p>{selectedPlantData.sun}</p>
            </div>
            <div className="detail-card">
              <h4>🌱 Propagation</h4>
              <p>{selectedPlantData.propagation}</p>
            </div>
            <div className="detail-card">
              <h4>📅 Harvest Time</h4>
              <p>{selectedPlantData.harvest}</p>
            </div>
          </div>
          <div className="local-tips">
            <h4>📍 Local Tips for Central Uganda</h4>
            <p>{selectedPlantData.tips}</p>
          </div>
          <button className="close-detail" onClick={() => onSelectPlant && onSelectPlant(null)}>
            Close
          </button>
        </div>
      )}

      <div className="plant-grid">
        {filteredPlants.map(plant => (
          <div 
            key={plant.id} 
            className="plant-card"
            onClick={() => onSelectPlant && onSelectPlant(plant.name)}
          >
            <div className="plant-card-header">
              <span className="plant-card-icon">{plant.icon}</span>
              <span className="plant-type-badge">{plant.type}</span>
            </div>
            <h3>{plant.name}</h3>
            <div className="plant-card-details">
              <p><strong>Water:</strong> {plant.water.split(',')[0]}</p>
              <p><strong>Sun:</strong> {plant.sun.split(',')[0]}</p>
              <p><strong>Propagation:</strong> {plant.propagation.split(' or ')[0]}</p>
            </div>
            <button className="view-details-btn">
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlantGuide;