import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, TrendingUp, Droplets, Wind, Thermometer } from 'lucide-react'
import { useWeather } from '../context/WeatherContext'
import { WeeklyForecast } from '../components/weather/WeeklyForecast'
import { WeatherTrends } from '../components/weather/WeatherTrends'
import { TemperatureChart } from '../components/ui/TemperatureChart'
import { AnimatedBackground } from '../components/ui/AnimatedBackground'
import LoadingSpinner from '../components/ui/LoadingSpinner'

export default function ForecastPage({ setPage }) {
  const { weatherData, forecastData, loading } = useWeather()

  if (loading) {
    return <LoadingSpinner />
  }

  // Prepare chart data
  const chartData = forecastData?.hourly?.map(hour => ({
    time: hour.time,
    temp: hour.temp,
    precipitation: hour.precipitation || 0
  })) || []

  // Calculate max wind speed safely
  const getMaxWindSpeed = () => {
    if (!forecastData?.hourly?.length) return 0
    const windSpeeds = forecastData.hourly.map(h => h.windSpeed || 0)
    return Math.max(...windSpeeds)
  }

  // Calculate temperature range
  const getMinTemp = () => {
    if (!forecastData?.daily?.length) return 0
    return Math.min(...forecastData.daily.map(d => d.minTemp))
  }

  const getMaxTemp = () => {
    if (!forecastData?.daily?.length) return 0
    return Math.max(...forecastData.daily.map(d => d.maxTemp))
  }

  // Calculate rainy days
  const getRainyDays = () => {
    if (!forecastData?.daily?.length) return 0
    return forecastData.daily.filter(d => (d.precipitation || 0) > 50).length
  }

  return (
    <>
      <AnimatedBackground weatherCondition={weatherData?.condition} />
      
      <div className="min-h-screen">
        {/* Header */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="glass-morphism sticky top-0 z-50"
        >
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <button
              onClick={() => setPage('home')}
              className="flex items-center gap-2 text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back</span>
            </button>
            
            <h1 className="text-xl font-bold text-white">Detailed Forecast</h1>
            
            <div className="w-20"></div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          <div className="space-y-6">
            {/* Current Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h2 className="text-3xl font-bold text-white">
                {weatherData?.city}, {weatherData?.country}
              </h2>
              <p className="text-white/60">7-Day Weather Forecast</p>
            </motion.div>

            {/* Temperature Trend Chart */}
            {chartData.length > 0 && (
              <TemperatureChart 
                data={chartData.slice(0, 24)} 
                title="24-Hour Temperature & Precipitation Trend"
              />
            )}

            {/* Weekly Forecast */}
            {forecastData?.daily && forecastData.daily.length > 0 && (
              <WeeklyForecast data={forecastData.daily} />
            )}

            {/* Weather Trends */}
            {forecastData && <WeatherTrends forecast={forecastData} />}

            {/* Additional Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <div className="weather-card">
                <div className="flex items-center gap-3 mb-3">
                  <Thermometer className="w-5 h-5 text-white/60" />
                  <h3 className="text-white font-semibold">Temperature Range</h3>
                </div>
                <p className="text-2xl text-white">
                  {getMinTemp()}° - {getMaxTemp()}°
                </p>
                <p className="text-white/60 text-sm mt-2">This week's range</p>
              </div>

              <div className="weather-card">
                <div className="flex items-center gap-3 mb-3">
                  <Droplets className="w-5 h-5 text-white/60" />
                  <h3 className="text-white font-semibold">Rainy Days</h3>
                </div>
                <p className="text-2xl text-white">
                  {getRainyDays()} days
                </p>
                <p className="text-white/60 text-sm mt-2">With {'>'}50% chance</p>
              </div>

              <div className="weather-card">
                <div className="flex items-center gap-3 mb-3">
                  <Wind className="w-5 h-5 text-white/60" />
                  <h3 className="text-white font-semibold">Peak Wind</h3>
                </div>
                <p className="text-2xl text-white">
                  {getMaxWindSpeed()} m/s
                </p>
                <p className="text-white/60 text-sm mt-2">Maximum wind speed</p>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </>
  )
}