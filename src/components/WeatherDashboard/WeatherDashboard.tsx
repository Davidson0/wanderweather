import React from 'react';
import { MapPin, Wind, Droplets, Thermometer, Sun, Moon, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog } from 'lucide-react';
import { getWeatherInfo } from '../../services/weatherApi';
import type { WeatherData } from '../../services/weatherApi';
import './WeatherDashboard.css';

interface WeatherDashboardProps {
  data: WeatherData | null;
  loading: boolean;
}

const WeatherDashboard: React.FC<WeatherDashboardProps> = ({ data, loading }) => {
  if (loading) {
    return (
      <div className="glass-panel weather-dashboard" style={{ alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        <div className="logo-icon">
          <Sun size={48} />
        </div>
        <p>Loading weather data...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="glass-panel weather-dashboard" style={{ alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
        <MapPin size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
        <h2>Welcome to WanderWeather</h2>
        <p style={{ textAlign: 'center', opacity: 0.8 }}>Search for a city above to see the current weather and start planning your trip.</p>
      </div>
    );
  }

  const { current, location } = data;
  const weatherInfo = getWeatherInfo(current.weatherCode, current.isDay);

  const renderIcon = () => {
    const props = { size: 100, strokeWidth: 1.5 };
    switch (weatherInfo.icon) {
      case 'sun': return <Sun {...props} />;
      case 'moon': return <Moon {...props} />;
      case 'cloud': return <Cloud {...props} />;
      case 'cloud-rain': return <CloudRain {...props} />;
      case 'cloud-snow': return <CloudSnow {...props} />;
      case 'cloud-lightning': return <CloudLightning {...props} />;
      case 'cloud-fog': return <CloudFog {...props} />;
      default: return <Sun {...props} />;
    }
  };

  return (
    <div className="glass-panel weather-dashboard">
      <div className="location-info">
        <h1 className="city-name">
          {location.name} <MapPin size={24} />
        </h1>
        <span className="country-name">{location.country}</span>
      </div>

      <div className="current-weather">
        <div className="temp-container">
          <span className="temperature">{current.temp}</span>
          <span className="unit">°C</span>
        </div>
        
        <div className="weather-icon-container">
          {renderIcon()}
          <span className="condition-text">{current.condition}</span>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value"><Thermometer size={20} /> {current.feelsLike}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value"><Wind size={20} /> {current.windSpeed} km/h</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value"><Droplets size={20} /> {current.humidity}%</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDashboard;
