// components/Weather.js
import React, { useState, useEffect } from 'react';
import '../styles/Weather.css';
import { getWeatherDataByLocation, getUserLocation, getForecastByLocation } from '../api/weatherApi';

function Weather({ userLocation }) {
  const [forecastDays, setForecastDays] = useState(3);
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userCoords, setUserCoords] = useState(null);
  const [forecastData, setForecastData] = useState(null);

  // Fetch weather on component mount
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        // Get user's current location
        const location = await getUserLocation();
        setUserCoords(location);
        
        // Fetch weather for that location
        const data = await getWeatherDataByLocation(location.latitude, location.longitude);
        setWeatherData(data);
        // Fetch forecast for that location
        try {
          const forecast = await getForecastByLocation(location.latitude, location.longitude);
          setForecastData(forecast);
        } catch (fErr) {
          console.warn('Could not fetch forecast:', fErr);
        }
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching weather:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  const currentWeather = weatherData ? {
    temp: Math.round(weatherData.main.temp),
    feelsLike: Math.round(weatherData.main.feels_like),
    condition: weatherData.weather[0].main,
    humidity: weatherData.main.humidity,
    rainfall: `${weatherData.clouds.all}% cloud cover`,
    wind: `${Math.round(weatherData.wind.speed)} km/h`,
    sunrise: new Date(weatherData.sys.sunrise * 1000).toLocaleTimeString(),
    sunset: new Date(weatherData.sys.sunset * 1000).toLocaleTimeString()
  } : {
    temp: 26,
    feelsLike: 28,
    condition: 'Partly Cloudy',
    humidity: 65,
    rainfall: '2.5mm',
    wind: '12 km/h',
    sunrise: '6:45 AM',
    sunset: '6:50 PM'
  };

  const forecast = [
    // If forecastData is available, map it to daily summaries below
  ];

  // derive 3-day summary from forecastData (5-day / 3-hour list)
  const derivedForecast = () => {
    if (!forecastData || !forecastData.list) return [];
    // group by date (YYYY-MM-DD)
    const groups = {};
    forecastData.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toISOString().slice(0, 10);
      if (!groups[date]) groups[date] = [];
      groups[date].push(item);
    });

    const days = Object.keys(groups).slice(0, 4).map((date) => {
      const items = groups[date];
      const temps = items.map(i => i.main.temp);
      const min = Math.min(...temps);
      const max = Math.max(...temps);
      // pick most frequent weather description
      const descCount = {};
      items.forEach(i => {
        const d = i.weather[0].description;
        descCount[d] = (descCount[d] || 0) + 1;
      });
      const description = Object.entries(descCount).sort((a,b) => b[1]-a[1])[0][0];
      return {
        date,
        min: Math.round(min),
        max: Math.round(max),
        description,
      };
    });

    // return next 3 days (skip today's remainder if you prefer)
    return days.slice(0, 3);
  ];

  const farmingRecommendations = [
    { condition: 'Rain > 60%', advice: 'Good day for planting and transplanting' },
    { condition: 'Sunny & Dry', advice: 'Water crops early morning or evening' },
    { condition: 'High Humidity', advice: 'Watch for fungal diseases, ensure good airflow' },
    { condition: 'Temperature > 28°C', advice: 'Provide shade for sensitive plants' },
  ];

  return (
    <div className="weather-page">
      {loading && <p>Loading weather data...</p>}
      {error && <p style={{color: 'red'}}>Error: {error}</p>}
      {!loading && !error && (
      <div>
      <div className="weather-header">
        <h2>Weather & Farming Conditions</h2>
        <p className="location-display">
          📍 {weatherData?.name || 'Your Location'} • Lat: {userCoords?.latitude.toFixed(4)}, Lng: {userCoords?.longitude.toFixed(4)}
        </p>
        
        <div className="forecast-toggle">
          <button 
            className={`forecast-btn ${forecastDays === 3 ? 'active' : ''}`}
            onClick={() => setForecastDays(3)}
          >
            3-Day Forecast
          </button>
          <button 
            className={`forecast-btn ${forecastDays === 7 ? 'active' : ''}`}
            onClick={() => setForecastDays(7)}
          >
            7-Day Forecast
          </button>
        </div>
        {/* Render derived forecast if available */}
        <div className="forecast-list">
          {forecastData ? (
            derivedForecast().map(day => (
              <div key={day.date} className="forecast-day">
                <strong>{day.date}</strong>
                <div>{day.description}</div>
                <div>High: {day.max}°C</div>
                <div>Low: {day.min}°C</div>
              </div>
            ))
          ) : (
            <p>No forecast available</p>
          )}
        </div>
      </div>

      <div className="weather-content">
        <div className="current-weather">
          <div className="current-main">
            <div className="temp-display">
              <div className="current-temp">{currentWeather.temp}°C</div>
              <div className="feels-like">Feels like {currentWeather.feelsLike}°C</div>
            </div>
            <div className="current-condition">
              <div className="condition-icon">⛅</div>
              <div className="condition-text">{currentWeather.condition}</div>
            </div>
          </div>
          
          <div className="current-details">
            <div className="detail-item">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{currentWeather.humidity}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Rainfall</span>
              <span className="detail-value">{currentWeather.rainfall}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Wind</span>
              <span className="detail-value">{currentWeather.wind}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Sunrise</span>
              <span className="detail-value">{currentWeather.sunrise}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Sunset</span>
              <span className="detail-value">{currentWeather.sunset}</span>
            </div>
          </div>
        </div>

        <div className="weather-forecast">
          <h3>{forecastDays}-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.slice(0, forecastDays).map((day, index) => (
              <div key={index} className="forecast-card">
                <div className="forecast-day">{day.day}</div>
                <div className="forecast-icon">{day.condition}</div>
                <div className="forecast-temp">
                  <span className="high">{day.high}°</span>
                  <span className="low">{day.low}°</span>
                </div>
                <div className="forecast-rain">💧 {day.rain}</div>
                <div className="forecast-advice">
                  {day.rain.includes('60') || day.rain.includes('70') 
                    ? 'Good planting day' 
                    : 'Normal farming day'}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="farming-recommendations">
          <h3>🌱 Farming Recommendations Based on Weather</h3>
          <div className="recommendations-grid">
            {farmingRecommendations.map((rec, index) => (
              <div key={index} className="recommendation-card">
                <div className="rec-condition">{rec.condition}</div>
                <div className="rec-advice">{rec.advice}</div>
              </div>
            ))}
          </div>
          
          <div className="weather-alert">
            <div className="alert-icon">⚠️</div>
            <div className="alert-content">
              <strong>Weather Alert for Farmers</strong>
              <p>High chance of rain tomorrow (70%). Consider delaying pesticide application and prepare drainage systems.</p>
            </div>
          </div>
        </div>

        <div className="irrigation-schedule">
          <h3>💧 Suggested Watering Schedule</h3>
          <div className="irrigation-card">
            <div className="irrigation-day">
              <strong>Today</strong>
              <span className="irrigation-status">Water in early morning</span>
            </div>
            <div className="irrigation-day">
              <strong>Tomorrow</strong>
              <span className="irrigation-status">No watering needed (rain expected)</span>
            </div>
            <div className="irrigation-day">
              <strong>Day after</strong>
              <span className="irrigation-status">Water late afternoon</span>
            </div>
          </div>
          <p className="irrigation-tip">
            💡 Tip: Water plants at the base to avoid leaf diseases and conserve water.
          </p>
        </div>
      </div>
      </div>
      )}
    </div>
  );
}

export default Weather;