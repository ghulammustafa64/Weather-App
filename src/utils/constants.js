// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://api.openweathermap.org/data/2.5',
  GEO_URL: 'https://api.openweathermap.org/geo/1.0',
  AIRE_URL: 'https://api.openweathermap.org/data/2.5/air_pollution',
  UV_URL: 'https://api.openweathermap.org/data/3.0/uvi',
  TIMEOUT: 10000,
  RETRY_COUNT: 3,
  RETRY_DELAY: 1000,
}

// Weather Condition Codes
export const WEATHER_CODES = {
  THUNDERSTORM: {
    id: [200, 201, 202, 210, 211, 212, 221, 230, 231, 232],
    name: 'Thunderstorm',
    icon: '⛈️',
    gradient: 'from-gray-700 to-gray-900',
    color: '#4a5568'
  },
  DRIZZLE: {
    id: [300, 301, 302, 310, 311, 312, 313, 314, 321],
    name: 'Drizzle',
    icon: '🌧️',
    gradient: 'from-blue-400 to-blue-600',
    color: '#63b3ed'
  },
  RAIN: {
    id: [500, 501, 502, 503, 504, 511, 520, 521, 522, 531],
    name: 'Rain',
    icon: '🌧️',
    gradient: 'from-blue-600 to-indigo-800',
    color: '#4299e1'
  },
  SNOW: {
    id: [600, 601, 602, 611, 612, 613, 615, 616, 620, 621, 622],
    name: 'Snow',
    icon: '❄️',
    gradient: 'from-blue-100 to-blue-300',
    color: '#bee3f8'
  },
  CLEAR: {
    id: [800],
    name: 'Clear',
    icon: '☀️',
    gradient: 'from-yellow-400 to-orange-500',
    color: '#f6ad55'
  },
  CLOUDS: {
    id: [801, 802, 803, 804],
    name: 'Clouds',
    icon: '☁️',
    gradient: 'from-gray-300 to-gray-500',
    color: '#cbd5e0'
  },
  MIST: {
    id: [701, 711, 721, 731, 741, 751, 761, 762, 771, 781],
    name: 'Mist',
    icon: '🌫️',
    gradient: 'from-gray-400 to-gray-600',
    color: '#a0aec0'
  }
}

// Unit Systems
export const UNITS = {
  metric: {
    temp: '°C',
    speed: 'm/s',
    distance: 'km',
    pressure: 'hPa',
    precipitation: 'mm'
  },
  imperial: {
    temp: '°F',
    speed: 'mph',
    distance: 'mi',
    pressure: 'inHg',
    precipitation: 'in'
  },
  standard: {
    temp: 'K',
    speed: 'm/s',
    distance: 'km',
    pressure: 'hPa',
    precipitation: 'mm'
  }
}

// Wind Directions
export const WIND_DIRECTIONS = [
  { degree: 0, name: 'N', full: 'North' },
  { degree: 22.5, name: 'NNE', full: 'North-Northeast' },
  { degree: 45, name: 'NE', full: 'Northeast' },
  { degree: 67.5, name: 'ENE', full: 'East-Northeast' },
  { degree: 90, name: 'E', full: 'East' },
  { degree: 112.5, name: 'ESE', full: 'East-Southeast' },
  { degree: 135, name: 'SE', full: 'Southeast' },
  { degree: 157.5, name: 'SSE', full: 'South-Southeast' },
  { degree: 180, name: 'S', full: 'South' },
  { degree: 202.5, name: 'SSW', full: 'South-Southwest' },
  { degree: 225, name: 'SW', full: 'Southwest' },
  { degree: 247.5, name: 'WSW', full: 'West-Southwest' },
  { degree: 270, name: 'W', full: 'West' },
  { degree: 292.5, name: 'WNW', full: 'West-Northwest' },
  { degree: 315, name: 'NW', full: 'Northwest' },
  { degree: 337.5, name: 'NNW', full: 'North-Northwest' }
]

// UV Index Levels
export const UV_LEVELS = [
  { min: 0, max: 2, level: 'Low', color: 'green', recommendation: 'No protection needed' },
  { min: 3, max: 5, level: 'Moderate', color: 'yellow', recommendation: 'Wear sunscreen' },
  { min: 6, max: 7, level: 'High', color: 'orange', recommendation: 'Protection required' },
  { min: 8, max: 10, level: 'Very High', color: 'red', recommendation: 'Extra protection needed' },
  { min: 11, max: 20, level: 'Extreme', color: 'purple', recommendation: 'Avoid outdoor activities' }
]

// Air Quality Index Levels
export const AQI_LEVELS = [
  { min: 1, max: 1, level: 'Good', color: 'green', description: 'Air quality is satisfactory' },
  { min: 2, max: 2, level: 'Fair', color: 'yellow', description: 'Air quality is acceptable' },
  { min: 3, max: 3, level: 'Moderate', color: 'orange', description: 'Sensitive groups may experience effects' },
  { min: 4, max: 4, level: 'Poor', color: 'red', description: 'Health effects possible for everyone' },
  { min: 5, max: 5, level: 'Very Poor', color: 'purple', description: 'Health warnings of emergency conditions' }
]

// Time Ranges
export const TIME_RANGES = {
  HOURLY_LIMIT: 24,
  DAILY_LIMIT: 7,
  WEEKLY_LIMIT: 10,
  HISTORY_DAYS: 5
}

// Default Coordinates
export const DEFAULT_COORDINATES = {
  lat: 51.5074,
  lon: -0.1278,
  name: 'London',
  country: 'GB'
}

// Local Storage Keys
export const STORAGE_KEYS = {
  THEME: 'atmosvision_theme',
  FAVORITES: 'atmosvision_favorites',
  SETTINGS: 'atmosvision_settings',
  CACHE: 'atmosvision_cache',
  LAST_LOCATION: 'atmosvision_last_location',
  USER_PREFS: 'atmosvision_user_preferences'
}

// Animation Durations (ms)
export const ANIMATION_DURATIONS = {
  FAST: 200,
  NORMAL: 500,
  SLOW: 800,
  PAGE_TRANSITION: 500,
  MODAL: 300,
  TOAST: 3000
}

// Breakpoints (px)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536
}

// Map Configuration
export const MAP_CONFIG = {
  DEFAULT_ZOOM: 10,
  MIN_ZOOM: 3,
  MAX_ZOOM: 18,
  TILE_SIZE: 256,
  ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> contributors'
}

// Weather Alert Types
export const ALERT_TYPES = {
  WARNING: 'warning',
  WATCH: 'watch',
  ADVISORY: 'advisory',
  STATEMENT: 'statement'
}

// Chart Colors
export const CHART_COLORS = {
  TEMPERATURE: '#ff6b6b',
  PRECIPITATION: '#4ecdc4',
  HUMIDITY: '#45b7d1',
  WIND: '#96ceb4',
  PRESSURE: '#feca57',
  CLOUDS: '#dfe6e9'
}

// Date Formats
export const DATE_FORMATS = {
  FULL: 'EEEE, MMMM do, yyyy',
  LONG: 'MMMM do, yyyy',
  MEDIUM: 'MMM do, yyyy',
  SHORT: 'MM/dd/yyyy',
  TIME: 'h:mm a',
  TIME_24H: 'HH:mm',
  DAY_MONTH: 'MMM dd',
  HOUR_MINUTE: 'HH:mm'
}

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  API_ERROR: 'Failed to fetch weather data. Please try again.',
  LOCATION_NOT_FOUND: 'Location not found. Please try a different search.',
  INVALID_API_KEY: 'Invalid API key. Please check your configuration.',
  RATE_LIMIT: 'Too many requests. Please try again later.',
  DEFAULT: 'Something went wrong. Please try again.'
}

// Success Messages
export const SUCCESS_MESSAGES = {
  LOCATION_ADDED: 'Location added to favorites',
  LOCATION_REMOVED: 'Location removed from favorites',
  SETTINGS_SAVED: 'Settings saved successfully',
  DATA_REFRESHED: 'Weather data refreshed'
}

// Loading Messages
export const LOADING_MESSAGES = [
  'Fetching latest weather data...',
  'Analyzing atmospheric conditions...',
  'Calculating temperature trends...',
  'Loading interactive map...',
  'Almost ready...'
]

// Weather Tips
export const WEATHER_TIPS = {
  HIGH_TEMP: 'Stay hydrated and avoid direct sunlight during peak hours',
  LOW_TEMP: 'Dress in layers and protect extremities from cold',
  HIGH_WIND: 'Secure loose objects and avoid outdoor activities',
  HIGH_UV: 'Apply sunscreen, wear hat and sunglasses',
  RAIN: 'Carry umbrella and wear waterproof clothing',
  SNOW: 'Drive carefully and wear warm insulated boots',
  THUNDERSTORM: 'Stay indoors and avoid using electronic devices',
  FOG: 'Drive with low beams and maintain safe distance'
}

// Default Settings
export const DEFAULT_SETTINGS = {
  theme: 'dark',
  units: 'metric',
  language: 'en',
  notifications: true,
  mapLayer: 'temperature',
  chartType: 'line',
  refreshInterval: 300000, // 5 minutes
  locationTracking: true
}

// API Endpoints
export const API_ENDPOINTS = {
  CURRENT_WEATHER: '/weather',
  FORECAST: '/forecast',
  HOURLY_FORECAST: '/forecast/hourly',
  DAILY_FORECAST: '/forecast/daily',
  AIR_POLLUTION: '/air_pollution',
  UV_INDEX: '/uvi',
  GEOCODE: '/geo/1.0/direct',
  REVERSE_GEOCODE: '/geo/1.0/reverse'
}

// Weather Map Layers
export const MAP_LAYERS = [
  { id: 'temperature', name: 'Temperature', icon: 'Thermometer', visible: true },
  { id: 'precipitation', name: 'Precipitation', icon: 'Droplets', visible: false },
  { id: 'clouds', name: 'Cloud Cover', icon: 'Cloud', visible: false },
  { id: 'wind', name: 'Wind Speed', icon: 'Wind', visible: false },
  { id: 'pressure', name: 'Pressure', icon: 'Gauge', visible: false }
]

// Temperature Ranges
export const TEMP_RANGES = {
  EXTREME_HOT: 40,
  VERY_HOT: 35,
  HOT: 30,
  WARM: 25,
  MILD: 20,
  COOL: 15,
  COLD: 10,
  VERY_COLD: 5,
  FREEZING: 0
}

// Humidity Levels
export const HUMIDITY_LEVELS = {
  VERY_DRY: 30,
  DRY: 40,
  COMFORTABLE: 60,
  HUMID: 70,
  VERY_HUMID: 80
}

// Visibility Levels (km)
export const VISIBILITY_LEVELS = {
  VERY_POOR: 1,
  POOR: 2,
  MODERATE: 4,
  GOOD: 10,
  EXCELLENT: 20
}

// Regular Expressions
export const REGEX = {
  CITY_NAME: /^[a-zA-Z\s\-']+$/,
  COUNTRY_CODE: /^[A-Z]{2}$/,
  POSTAL_CODE: /^\d{5}(-\d{4})?$/,
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  URL: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
}

// Cache Configuration
export const CACHE_CONFIG = {
  TTL: 300000, // 5 minutes
  MAX_ITEMS: 100,
  CLEANUP_INTERVAL: 3600000 // 1 hour
}

// Request Configuration
export const REQUEST_CONFIG = {
  MAX_RETRIES: 3,
  RETRY_DELAY: 1000,
  TIMEOUT: 10000,
  MAX_CONCURRENT: 5
}