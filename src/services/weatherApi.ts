import axios from 'axios';

export interface WeatherData {
  location: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

const WEATHER_ICONS: Record<string, string> = {
  'Clear': '☀',
  'Sunny': '☀',
  'Partly cloudy': '⛅',
  'Cloudy': '☁',
  'Overcast': '☁',
  'Mist': '🌫',
  'Fog': '🌫',
  'Light rain': '🌧',
  'Rain': '🌧',
  'Heavy rain': '🌧',
  'Light snow': '🌨',
  'Snow': '❄',
  'Heavy snow': '❄',
  'Thunderstorm': '⛈',
  'Thunder': '⛈',
};

function getWeatherIcon(condition: string): string {
  for (const [key, icon] of Object.entries(WEATHER_ICONS)) {
    if (condition.toLowerCase().includes(key.toLowerCase())) {
      return icon;
    }
  }
  return '🌡';
}

export async function fetchWeather(location?: string): Promise<WeatherData> {
  try {
    // wttr.in auto-detects location if not specified
    const loc = location || '';
    const response = await axios.get(`https://wttr.in/${loc}?format=j1`, {
      timeout: 10000,
      headers: {
        'User-Agent': 'dev-pulse-dashboard'
      }
    });

    const current = response.data.current_condition[0];
    const area = response.data.nearest_area[0];

    const condition = current.weatherDesc[0].value;

    return {
      location: area.areaName[0].value,
      temperature: parseInt(current.temp_C, 10),
      feelsLike: parseInt(current.FeelsLikeC, 10),
      condition: condition,
      humidity: parseInt(current.humidity, 10),
      windSpeed: parseInt(current.windspeedKmph, 10),
      icon: getWeatherIcon(condition)
    };
  } catch (error) {
    throw new Error('Failed to fetch weather data');
  }
}
