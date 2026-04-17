import React from 'react'
import { motion } from 'framer-motion'
import { CurrentWeather } from './CurrentWeather'
import { HourlyForecast } from './HourlyForecast'
import { WeeklyForecast } from './WeeklyForecast'
import { WeatherDetails } from './WeatherDetails'
import { WeatherTrends } from './WeatherTrends'
import { useWeather } from '../../context/WeatherContext'
import LoadingSpinner from '../ui/LoadingSpinner'

export const WeatherDashboard = () => {
  const { weatherData, forecastData, loading, error } = useWeather()

  if (loading) {
    return <LoadingSpinner />
  }

  if (error) {
    return (
      <div className="text-center text-white p-8">
        <p className="text-xl">Error: {error}</p>
      </div>
    )
  }

  if (!weatherData || !forecastData) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main weather info */}
        <div className="lg:col-span-2 space-y-6">
          <CurrentWeather data={weatherData} />
          <HourlyForecast data={forecastData.hourly} />
          <WeatherTrends forecast={forecastData} />
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          <WeatherDetails data={weatherData} />
          <WeeklyForecast data={forecastData.daily} />
        </div>
      </div>
    </motion.div>
  )
}