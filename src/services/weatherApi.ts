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

const FALLBACK_LOCATION = 'Eilat';

async function fetchWeatherForLocation(location: string): Promise<WeatherData> {
  const response = await axios.get(`https://wttr.in/${encodeURIComponent(location)}?format=j1`, {
    timeout: 15000,
    headers: {
      'User-Agent': 'curl/7.68.0',
      'Accept': 'application/json'
    }
  });

  const data = response.data;

  if (!data || !data.current_condition || !data.current_condition[0]) {
    throw new Error('Invalid response format');
  }

  const current = data.current_condition[0];
  const area = data.nearest_area?.[0];

  const condition = current.weatherDesc?.[0]?.value || 'Unknown';

  return {
    location: area?.areaName?.[0]?.value || location,
    temperature: parseInt(current.temp_C, 10) || 0,
    feelsLike: parseInt(current.FeelsLikeC, 10) || 0,
    condition: condition,
    humidity: parseInt(current.humidity, 10) || 0,
    windSpeed: parseInt(current.windspeedKmph, 10) || 0,
    icon: getWeatherIcon(condition)
  };
}

export async function fetchWeather(location?: string): Promise<WeatherData> {
  // If a specific location is provided, use it
  if (location) {
    return fetchWeatherForLocation(location);
  }

  // Try auto-detection first, fallback to default city
  try {
    return await fetchWeatherForLocation('');
  } catch (error) {
    // Auto-location failed, try fallback city
    try {
      return await fetchWeatherForLocation(FALLBACK_LOCATION);
    } catch (fallbackError) {
      throw new Error('Failed to fetch weather data');
    }
  }
}
