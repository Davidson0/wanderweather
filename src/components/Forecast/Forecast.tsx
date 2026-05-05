import React from 'react';
import { Calendar, Sun, Cloud, CloudRain, CloudSnow, CloudLightning, CloudFog } from 'lucide-react';
import { getWeatherInfo } from '../../services/weatherApi';
import type { WeatherData } from '../../services/weatherApi';
import './Forecast.css';

interface ForecastProps {
  data: WeatherData | null;
}

const Forecast: React.FC<ForecastProps> = ({ data }) => {
  if (!data) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const getIcon = (code: number) => {
    const info = getWeatherInfo(code, true);
    const props = { size: 24, strokeWidth: 1.5 };
    switch (info.icon) {
      case 'sun': return <Sun {...props} />;
      case 'cloud': return <Cloud {...props} />;
      case 'cloud-rain': return <CloudRain {...props} />;
      case 'cloud-snow': return <CloudSnow {...props} />;
      case 'cloud-lightning': return <CloudLightning {...props} />;
      case 'cloud-fog': return <CloudFog {...props} />;
      default: return <Sun {...props} />;
    }
  };

  return (
    <div className="glass-panel forecast-container">
      <h3 className="forecast-title">
        <Calendar size={20} /> 5-Day Forecast
      </h3>
      <div className="forecast-list">
        {data.forecast.map((day, index) => (
          <div key={index} className="forecast-item">
            <span className="forecast-date">{formatDate(day.date)}</span>
            <div className="forecast-icon">
              {getIcon(day.weatherCode)}
            </div>
            <div className="forecast-temps">
              <span className="temp-max">{day.maxTemp}°</span>
              <span className="temp-min">{day.minTemp}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Forecast;
