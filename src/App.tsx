import React, { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import SearchBar from './components/SearchBar/SearchBar';
import WeatherDashboard from './components/WeatherDashboard/WeatherDashboard';
import Forecast from './components/Forecast/Forecast';
import TravelPlanner from './components/TravelPlanner/TravelPlanner';
import { getWeatherData, getWeatherInfo } from './services/weatherApi';
import type { WeatherData, SearchResult } from './services/weatherApi';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState('theme-night');
  
  useEffect(() => {
    handleLocationSelect({
      id: 745044,
      name: 'Istanbul',
      country: 'Turkey',
      latitude: 41.0138,
      longitude: 28.9497
    });
  }, []);

  const handleLocationSelect = async (location: SearchResult) => {
    setLoading(true);
    const data = await getWeatherData(
      location.latitude,
      location.longitude,
      location.name,
      location.country
    );
    
    setWeatherData(data);
    
    if (data) {
      const info = getWeatherInfo(data.current.weatherCode, data.current.isDay);
      setTheme(info.theme);
      document.body.className = info.theme;
    }
    
    setLoading(false);
  };

  return (
    <div className={`app-wrapper ${theme}`}>
      <div className="app-container">
        <header className="header">
          <div className="logo animate-fade-in">
            <Compass className="logo-icon" size={32} color="var(--accent-color)" />
            <span>WanderWeather</span>
          </div>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <SearchBar onLocationSelect={handleLocationSelect} />
          </div>
        </header>

        <main className="main-content">
          <div className="left-panel">
            <WeatherDashboard data={weatherData} loading={loading} />
            <Forecast data={weatherData} />
          </div>
          
          <div className="right-panel">
            {weatherData && (
              <TravelPlanner 
                locationId={`${weatherData.location.name}-${weatherData.location.country}`.toLowerCase().replace(/\s+/g, '-')} 
                locationName={weatherData.location.name} 
              />
            )}
          </div>
        </main>

        <footer className="footer">
          <p>Developed by Ramazan Çelik (Davidson) &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
