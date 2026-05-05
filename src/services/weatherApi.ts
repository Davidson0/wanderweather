export interface WeatherData {
  current: {
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    condition: string;
    isDay: boolean;
    weatherCode: number;
  };
  forecast: {
    date: string;
    maxTemp: number;
    minTemp: number;
    weatherCode: number;
  }[];
  location: {
    name: string;
    country: string;
  };
}

export interface SearchResult {
  id: number;
  name: string;
  country: string;
  admin1?: string; // state/region
  latitude: number;
  longitude: number;
}

export const getWeatherInfo = (code: number, isDay: boolean = true) => {
  if (code === 0) return { condition: 'Sunny', theme: isDay ? 'theme-sunny' : 'theme-night', icon: 'sun' };
  if (code >= 1 && code <= 3) return { condition: 'Cloudy', theme: 'theme-cloudy', icon: 'cloud' };
  if (code >= 45 && code <= 48) return { condition: 'Foggy', theme: 'theme-cloudy', icon: 'cloud-fog' };
  if (code >= 51 && code <= 67) return { condition: 'Rainy', theme: 'theme-rainy', icon: 'cloud-rain' };
  if (code >= 71 && code <= 77) return { condition: 'Snowy', theme: 'theme-snow', icon: 'cloud-snow' };
  if (code >= 80 && code <= 82) return { condition: 'Showers', theme: 'theme-rainy', icon: 'cloud-rain' };
  if (code >= 95 && code <= 99) return { condition: 'Thunderstorm', theme: 'theme-rainy', icon: 'cloud-lightning' };
  
  return { condition: 'Unknown', theme: 'theme-cloudy', icon: 'cloud' };
};

export const searchCities = async (query: string): Promise<SearchResult[]> => {
  if (!query || query.length < 2) return [];
  
  try {
    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Error searching cities:", error);
    return [];
  }
};

export const getWeatherData = async (lat: number, lon: number, name: string, country: string): Promise<WeatherData | null> => {
  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    );
    const data = await response.json();

    const currentCode = data.current.weather_code;
    const isDay = data.current.is_day === 1;
    const conditionInfo = getWeatherInfo(currentCode, isDay);

    const forecast = data.daily.time.slice(1, 6).map((time: string, index: number) => ({
      date: time,
      maxTemp: Math.round(data.daily.temperature_2m_max[index + 1]),
      minTemp: Math.round(data.daily.temperature_2m_min[index + 1]),
      weatherCode: data.daily.weather_code[index + 1],
    }));

    return {
      current: {
        temp: Math.round(data.current.temperature_2m),
        feelsLike: Math.round(data.current.apparent_temperature),
        humidity: data.current.relative_humidity_2m,
        windSpeed: Math.round(data.current.wind_speed_10m),
        condition: conditionInfo.condition,
        isDay: isDay,
        weatherCode: currentCode,
      },
      forecast,
      location: {
        name,
        country,
      }
    };
  } catch (error) {
    console.error("Error fetching weather data:", error);
    return null;
  }
};
