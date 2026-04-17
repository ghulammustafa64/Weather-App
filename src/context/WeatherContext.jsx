import React, { createContext, useContext, useState, useCallback } from 'react'
import { weatherService } from '../services/weatherService'

const WeatherContext = createContext()

export const useWeather = () => {
  const context = useContext(WeatherContext)
  if (!context) {
    throw new Error('useWeather must be used within WeatherProvider')
  }
  return context
}

export const WeatherProvider = ({ children }) => {
  const [weatherData, setWeatherData] = useState(null)
  const [forecastData, setForecastData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [selectedLocation, setSelectedLocation] = useState({
    name: 'Karachi',
    lat: 24.8607,
    lon: 67.0011,
  })

  const fetchWeather = useCallback(async (location) => {
    if (!location?.lat || !location?.lon) return
    
    setLoading(true)
    setError(null)
    
    try {
      const [current, forecast] = await Promise.all([
        weatherService.getCurrentWeather(location.lat, location.lon),
        weatherService.getForecast(location.lat, location.lon),
      ])
      
      setWeatherData({ ...current, city: location.name || current.city })
      setForecastData(forecast)
      setSelectedLocation(location)
    } catch (err) {
      console.error('Weather fetch error:', err)
      setError(err.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }, [])

  const searchLocation = useCallback(async (query) => {
    if (!query || query.length < 2) return
    
    setLoading(true)
    setError(null)
    
    try {
      const locations = await weatherService.searchLocation(query)
      if (locations && locations.length > 0) {
        const location = locations[0]
        await fetchWeather(location)
        return location
      } else {
        throw new Error('Location not found')
      }
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [fetchWeather])

  // Load default weather on mount
  React.useEffect(() => {
    fetchWeather(selectedLocation)
  }, [])

  const value = {
    weatherData,
    forecastData,
    loading,
    error,
    selectedLocation,
    fetchWeather,
    searchLocation,
  }

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  )
}