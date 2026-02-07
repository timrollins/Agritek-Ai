import React, { useState, useEffect } from 'react';
import PlantAdvisor from '../api/PlantAdvisor';
import { getWeatherDataByLocation, getUserLocation } from '../api/weatherApi';
import '../styles/PlantGuide.css';

const PlantAdvisorUI = () => {
  const [selectedPlant, setSelectedPlant] = useState('tomatoes');
  const [daysFromPlanting, setDaysFromPlanting] = useState(15);
  const [symptom, setSymptom] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [advisor, setAdvisor] = useState(null);

  // Initialize advisor when plant changes
  useEffect(() => {
    const newAdvisor = new PlantAdvisor(selectedPlant);
    setAdvisor(newAdvisor);
  }, [selectedPlant]);

  // Fetch weather on mount
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const location = await getUserLocation();
        const data = await getWeatherDataByLocation(location.latitude, location.longitude);
        setWeatherData(data);
      } catch (err) {
        console.error('Weather fetch failed:', err);
      }
    };
    fetchWeather();
  }, []);

  // Generate recommendations when inputs change
  useEffect(() => {
    if (!advisor) return;
    setLoading(true);
    setTimeout(() => {
      const recs = advisor.generateRecommendations({
        weatherData,
        symptom,
        daysFromPlanting,
      });
      setRecommendations(recs);
      setLoading(false);
    }, 300);
  }, [advisor, daysFromPlanting, symptom, weatherData]);

  return (
    <div className="plant-advisor" style={{ padding: '20px', maxWidth: '1000px' }}>
      <h2>🌱 Smart Plant Advisor</h2>
      <p>Get AI-powered recommendations based on weather, growth stage, and plant health.</p>

      {/* Input Controls */}
      <div className="advisor-inputs" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div>
          <label><strong>Plant Type:</strong></label>
          <select value={selectedPlant} onChange={e => setSelectedPlant(e.target.value)}>
            <option value="beans">Beans</option>
            <option value="tomatoes">Tomatoes</option>
            <option value="roses">Roses</option>
          </select>
        </div>

        <div>
          <label><strong>Days Since Planting:</strong> {daysFromPlanting}</label>
          <input 
            type="range" 
            min="0" 
            max="120" 
            value={daysFromPlanting}
            onChange={e => setDaysFromPlanting(Number(e.target.value))}
            style={{ width: '100%' }}
          />
        </div>

        <div>
          <label><strong>Symptom/Disease (optional):</strong></label>
          <input 
            type="text" 
            placeholder="e.g., brown spots, wilting..."
            value={symptom}
            onChange={e => setSymptom(e.target.value)}
            style={{ width: '100%', padding: '8px' }}
          />
        </div>

        <div>
          <strong>Weather:</strong>
          <p>
            {weatherData ? (
              <>
                {Math.round(weatherData.main.temp)}°C, {weatherData.weather[0].description}
              </>
            ) : (
              'Detecting...'
            )}
          </p>
        </div>
      </div>

      {/* Warnings */}
      {recommendations?.warnings.length > 0 && (
        <div className="warnings" style={{ backgroundColor: '#fff3cd', border: '2px solid #ff6b6b', borderRadius: '8px', padding: '15px', marginBottom: '20px' }}>
          <h3>⚠️ Warnings</h3>
          {recommendations.warnings.map((warning, idx) => (
            <p key={idx} style={{ margin: '5px 0', color: '#d32f2f' }}>
              • {warning}
            </p>
          ))}
        </div>
      )}

      {/* Issues Detected */}
      {recommendations?.issues.length > 0 && (
        <div className="issues" style={{ backgroundColor: '#f3e5f5', borderRadius: '8px', padding: '15px', marginBottom: '20px' }}>
          <h3>🔍 Issues Detected</h3>
          {recommendations.issues.map((issue, idx) => (
            <div key={idx} style={{ marginBottom: '15px', padding: '10px', backgroundColor: '#fff', borderRadius: '4px' }}>
              {issue.type === 'weather' && (
                <>
                  <strong>Weather Stress:</strong>
                  <ul>
                    {issue.stresses.map(s => (
                      <li key={s}>{s.toUpperCase()}</li>
                    ))}
                  </ul>
                </>
              )}
              {issue.type === 'disease' && (
                <>
                  <strong>🦠 Disease: {issue.name}</strong>
                  <p><u>Symptoms:</u> {issue.symptoms.join(', ')}</p>
                  <p><u>Cause:</u> {issue.causes}</p>
                </>
              )}
              {issue.type === 'growth_stage' && (
                <>
                  <strong>📊 Growth Stage: {issue.stage}</strong>
                  <p>Progress: {issue.progress}</p>
                  <p>Days remaining: {issue.daysRemaining}</p>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Action Recommendations */}
      {recommendations?.actions.length > 0 && (
        <div className="actions" style={{ marginTop: '20px' }}>
          <h3>📋 Recommended Actions</h3>
          {recommendations.actions.map((action, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: action.priority === 'CRITICAL' ? '#ffcdd2' : action.priority === 'URGENT' ? '#ffe0b2' : action.priority === 'HIGH' ? '#fff9c4' : '#e8f5e9',
                border: `3px solid ${action.priority === 'CRITICAL' ? '#d32f2f' : action.priority === 'URGENT' ? '#f57c00' : action.priority === 'HIGH' ? '#fbc02d' : '#388e3c'}`,
                borderRadius: '8px',
                padding: '15px',
                marginBottom: '15px',
              }}
            >
              <h4>
                {action.priority === 'CRITICAL' && '🚨 CRITICAL: '}
                {action.priority === 'URGENT' && '⚡ URGENT: '}
                {action.priority === 'HIGH' && '⚠️ HIGH: '}
                {action.priority === 'MEDIUM' && '📌 '}
                {action.category}
              </h4>

              {action.action && <p><em>{action.action}</em></p>}

              {action.actions && (
                <ul>
                  {action.actions.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              )}

              {action.steps && (
                <>
                  <strong>Steps:</strong>
                  <ol>
                    {action.steps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </>
              )}

              {action.water && (
                <div style={{ marginTop: '10px', backgroundColor: '#fff', padding: '10px', borderRadius: '4px' }}>
                  <strong>Stage Details:</strong>
                  <p>💧 Water: {action.water.frequency} - {action.water.amount}</p>
                  <p>🌡️ Temperature: {action.temperature.min}°C - {action.temperature.max}°C</p>
                  <p>💧 Irrigation: {action.irrigation}</p>
                  <p>🌿 Fertilizer: {action.fertilizers}</p>
                  <p>📝 Other: {action.other}</p>
                </div>
              )}

              {action.prevention && (
                <div style={{ marginTop: '10px', backgroundColor: '#f1f8e9', padding: '10px', borderRadius: '4px' }}>
                  <strong>Prevention:</strong>
                  <ul style={{ marginLeft: '20px' }}>
                    {action.prevention.map((prev, i) => (
                      <li key={i}>{prev}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {loading && <p style={{ textAlign: 'center', color: '#666' }}>Analyzing... ⏳</p>}
    </div>
  );
};

export default PlantAdvisorUI;
