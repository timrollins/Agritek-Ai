import React, { useState } from 'react';
import { getPlantNeeds, listPlants } from '../data/plantNeeds';
import '../styles/PlantGuide.css';

const PlantNeeds = () => {
  const plants = listPlants();
  const [selected, setSelected] = useState(plants[0] || 'beans');
  const data = getPlantNeeds(selected);

  return (
    <div className="plant-needs">
      <h2>Plant Needs</h2>
      <label>
        Choose plant:{' '}
        <select value={selected} onChange={e => setSelected(e.target.value)}>
          {plants.map(p => (
            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
          ))}
        </select>
      </label>

      {data && (
        <div className="plant-details">
          <h3>{data.name}</h3>
          {data.stages.map(stage => (
            <div key={stage.stage} className="stage">
              <h4>{stage.stage}</h4>
              <ul>
                <li><strong>Duration:</strong> {stage.duration_days} days</li>
                <li><strong>Water:</strong> {stage.water.frequency} — {stage.water.amount}</li>
                <li><strong>Temperature:</strong> {stage.temperature_c.min}°C — {stage.temperature_c.max}°C</li>
                <li><strong>Irrigation:</strong> {stage.irrigation_period}</li>
                <li><strong>Fertilizers:</strong> {stage.fertilizers}</li>
                <li><strong>Other:</strong> {stage.other}</li>
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlantNeeds;
