export const CONFIG = {
  API: {
    OPENWEATHER: {
      KEY: import.meta.env.VITE_OPENWEATHER_API_KEY || '',
      BASE_URL: 'https://api.open-meteo.com/v1',
      GEO_URL: 'https://geocoding-api.open-meteo.com/v1'
    }
  },
  APP: {
    NAME: import.meta.env.VITE_APP_NAME || 'AtmosVision',
    VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
    DEFAULT_CITY: import.meta.env.VITE_DEFAULT_CITY || 'London',
    DEFAULT_UNITS: 'metric'
  },
  CACHE: {
    DURATION: 300000,
    MAX_REQUESTS: 60,
    TIMEOUT: 10000
  }
}

export const WEATHER_CODES = {
  Thunderstorm: { icon: '⛈️', gradient: 'from-gray-700 to-gray-900' },
  Drizzle: { icon: '🌧️', gradient: 'from-blue-400 to-blue-600' },
  Rain: { icon: '🌧️', gradient: 'from-blue-600 to-indigo-800' },
  Snow: { icon: '❄️', gradient: 'from-blue-100 to-blue-300' },
  Clear: { icon: '☀️', gradient: 'from-yellow-400 to-orange-500' },
  Clouds: { icon: '☁️', gradient: 'from-gray-300 to-gray-500' },
  Mist: { icon: '🌫️', gradient: 'from-gray-400 to-gray-600' },
  Fog: { icon: '🌫️', gradient: 'from-gray-400 to-gray-600' }
}

export const UNITS = {
  metric: { temp: '°C', speed: 'm/s', distance: 'km' },
  imperial: { temp: '°F', speed: 'mph', distance: 'mi' }
}