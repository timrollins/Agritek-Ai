// App.jsx
import React, { useState } from 'react';
import './styles/Global.css';
import Dashboard from './components/Dashboard.jsx';
import PlantGuide from './components/PlantGuide.jsx';
import Schedule from './components/Schedule.jsx';
import Weather from './components/Weather.jsx';
import CropIdentifier from './components/CropIdentifier.jsx';
import Sidebar from './components/Sidebar.jsx';
import Header from './components/Header.jsx';
import Login from './components/Login.jsx';
import WeatherTest from './components/WeatherTest.jsx';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userLocation, setUserLocation] = useState({ lat: 0.3476, lng: 32.5825 }); // Kampala coordinates
  const [selectedPlant, setSelectedPlant] = useState(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleLocationUpdate = (newLocation) => {
    setUserLocation(newLocation);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard 
          userLocation={userLocation} 
          onLocationUpdate={handleLocationUpdate}
          onSelectPlant={setSelectedPlant}
        />;
      case 'plant-guide':
        return <PlantGuide 
          onSelectPlant={setSelectedPlant}
          selectedPlant={selectedPlant}
        />;
      case 'crop-identifier':
        return <CropIdentifier />;
      case 'schedule':
        return <Schedule userLocation={userLocation} />;
      case 'weather':
        return <Weather userLocation={userLocation} />;
      default:
        return <Dashboard 
          userLocation={userLocation} 
          onLocationUpdate={handleLocationUpdate}
          onSelectPlant={setSelectedPlant}
        />;
    }
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <WeatherTest />
      <Header onLogout={handleLogout} />
      <div className="main-content">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        <main className="content-area">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default App;
