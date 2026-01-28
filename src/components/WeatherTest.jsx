import React, { useState, useEffect } from 'react';
import { getWeatherDataByLocation, getUserLocation } from '../api/weatherApi';

const WeatherTest = () => {
  const [status, setStatus] = useState('Testing...');
  const [locationData, setLocationData] = useState(null);
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    const test = async () => {
      try {
        // Step 1: Get user location
        console.log('Step 1: Getting user location...');
        setStatus('Step 1: Getting user location...');
        const location = await getUserLocation();
        console.log('✅ Location fetched:', location);
        setLocationData(location);

        // Step 2: Fetch weather
        console.log('Step 2: Fetching weather data...');
        setStatus('Step 2: Fetching weather data...');
        const weather = await getWeatherDataByLocation(location.latitude, location.longitude);
        console.log('✅ Weather fetched:', weather);
        setWeatherData(weather);

        // Step 3: Success
        setStatus('✅ SUCCESS! API is working!');
      } catch (error) {
        console.error('❌ Test failed:', error);
        setStatus(`❌ Error: ${error.message}`);
      }
    };

    test();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial', backgroundColor: '#f0f0f0', margin: '10px' }}>
      <h2>Weather API Test</h2>
      <p><strong>Status:</strong> {status}</p>
      
      {locationData && (
        <div style={{ backgroundColor: '#e3f2fd', padding: '10px', marginTop: '10px' }}>
          <h3>📍 Your Location:</h3>
          <p>Latitude: {locationData.latitude}</p>
          <p>Longitude: {locationData.longitude}</p>
        </div>
      )}

      {weatherData && (
        <div style={{ backgroundColor: '#e8f5e9', padding: '10px', marginTop: '10px' }}>
          <h3>🌤️ Current Weather:</h3>
          <p><strong>City:</strong> {weatherData.name}, {weatherData.sys.country}</p>
          <p><strong>Temperature:</strong> {Math.round(weatherData.main.temp)}°C</p>
          <p><strong>Condition:</strong> {weatherData.weather[0].description}</p>
          <p><strong>Humidity:</strong> {weatherData.main.humidity}%</p>
          <p><strong>Wind Speed:</strong> {Math.round(weatherData.wind.speed)} m/s</p>
          <p><strong>Feels Like:</strong> {Math.round(weatherData.main.feels_like)}°C</p>
        </div>
      )}
    </div>
  );
};

export default WeatherTest;
