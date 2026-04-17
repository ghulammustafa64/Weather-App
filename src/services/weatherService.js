import axios from 'axios'

const OPENMETEO_URL = 'https://api.open-meteo.com/v1'
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1'

class WeatherService {
  async getCurrentWeather(lat, lon) {
    try {
      const response = await axios.get(`${OPENMETEO_URL}/forecast`, {
        params: {
          latitude: lat,
          longitude: lon,
          current_weather: true,
          hourly: 'temperature_2m,relativehumidity_2m,windspeed_10m',
          timezone: 'auto'
        }
      })

      return this.formatCurrentWeather(response.data, lat, lon)
    } catch (error) {
      console.error('OpenMeteo error:', error)
      throw new Error('Failed to fetch weather data')
    }
  }

  async getForecast(lat, lon) {
    try {
      const response = await axios.get(`${OPENMETEO_URL}/forecast`, {
        params: {
          latitude: lat,
          longitude: lon,
          hourly: 'temperature_2m,relativehumidity_2m,windspeed_10m,precipitation',
          daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,weathercode',
          timezone: 'auto',
          forecast_days: 7
        }
      })

      return this.formatForecast(response.data)
    } catch (error) {
      console.error('OpenMeteo forecast error:', error)
      throw new Error('Failed to fetch forecast data')
    }
  }

  async searchLocation(query) {
    try {
      const response = await axios.get(`${GEOCODING_URL}/search`, {
        params: {
          name: query,
          count: 5,
          language: 'en',
          format: 'json'
        }
      })

      return response.data.results.map(location => ({
        name: location.name,
        country: location.country,
        state: location.admin1,
        lat: location.latitude,
        lon: location.longitude,
        fullName: [location.name, location.admin1, location.country].filter(Boolean).join(', ')
      }))
    } catch (error) {
      console.error('Geocoding error:', error)
      return []
    }
  }

  formatCurrentWeather(data, lat, lon) {
    const current = data.current_weather
    
    // Get weather condition from weather code
    const weatherCode = data.daily?.weathercode?.[0] || 0
    const condition = this.getWeatherCondition(weatherCode)
    
    return {
      temp: Math.round(current.temperature),
      feelsLike: Math.round(current.temperature),
      humidity: data.hourly?.relativehumidity_2m?.[0] || 65,
      pressure: 1013,
      windSpeed: current.windspeed,
      windDeg: current.winddirection || 180,
      visibility: 10,
      uvIndex: 5,
      condition: condition,
      description: condition,
      icon: this.getWeatherIcon(condition),
      city: 'Current Location',
      country: '',
      sunrise: Date.now() / 1000,
      sunset: (Date.now() / 1000) + 43200,
      timestamp: Date.now()
    }
  }

  formatForecast(data) {
    const hourly = []
    const daily = []
    
    // Process hourly data (next 24 hours)
    for (let i = 0; i < 24 && i < data.hourly.time.length; i++) {
      const hour = new Date(data.hourly.time[i])
      hourly.push({
        time: hour.getHours(),
        temp: Math.round(data.hourly.temperature_2m[i]),
        condition: this.getWeatherCondition(data.daily?.weathercode?.[0] || 0),
        icon: this.getWeatherIcon(this.getWeatherCondition(data.daily?.weathercode?.[0] || 0)),
        precipitation: data.hourly.precipitation?.[i] || 0,
        humidity: data.hourly.relativehumidity_2m?.[i] || 60,
        windSpeed: data.hourly.windspeed_10m?.[i] || 5
      })
    }
    
    // Process daily data
    for (let i = 0; i < data.daily.time.length && i < 7; i++) {
      const date = new Date(data.daily.time[i])
      const weatherCode = data.daily.weathercode[i]
      const condition = this.getWeatherCondition(weatherCode)
      
      daily.push({
        date: data.daily.time[i],
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        minTemp: Math.round(data.daily.temperature_2m_min[i]),
        maxTemp: Math.round(data.daily.temperature_2m_max[i]),
        condition: condition,
        icon: this.getWeatherIcon(condition),
        precipitation: data.daily.precipitation_probability_max[i] || 0
      })
    }
    
    return { hourly, daily }
  }

  getWeatherCondition(code) {
    // WMO Weather Interpretation Codes (https://open-meteo.com/en/docs)
    const conditions = {
      0: 'Clear',
      1: 'Clear',
      2: 'Clouds',
      3: 'Clouds',
      45: 'Fog',
      48: 'Fog',
      51: 'Drizzle',
      53: 'Drizzle',
      55: 'Drizzle',
      56: 'Drizzle',
      57: 'Drizzle',
      61: 'Rain',
      63: 'Rain',
      65: 'Rain',
      66: 'Rain',
      67: 'Rain',
      71: 'Snow',
      73: 'Snow',
      75: 'Snow',
      77: 'Snow',
      80: 'Rain',
      81: 'Rain',
      82: 'Rain',
      85: 'Snow',
      86: 'Snow',
      95: 'Thunderstorm',
      96: 'Thunderstorm',
      99: 'Thunderstorm'
    }
    return conditions[code] || 'Clear'
  }

  getWeatherIcon(condition) {
    const icons = {
      'Clear': '01d',
      'Clouds': '03d',
      'Rain': '10d',
      'Snow': '13d',
      'Drizzle': '09d',
      'Thunderstorm': '11d',
      'Fog': '50d'
    }
    return icons[condition] || '01d'
  }
}

export const weatherService = new WeatherService()