import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Map, Calendar, Compass } from 'lucide-react'
import { WeatherDashboard } from '../components/weather/WeatherDashboard'
import { SearchBar } from '../components/ui/SearchBar'
import { AnimatedBackground } from '../components/ui/AnimatedBackground'
import { useWeather } from '../context/WeatherContext'
import { useGeolocation } from '../hooks/useGeolocation'

export default function HomePage({ setPage }) {
  const { fetchWeather, weatherData } = useWeather()
  const { location } = useGeolocation()

  useEffect(() => {
    if (location) {
      fetchWeather({ name: 'Current Location', ...location })
    }
  }, [location])

  return (
    <>
      <AnimatedBackground weatherCondition={weatherData?.condition} />
      
      <div className="min-h-screen">
        {/* Header */}
        <header className="glass-morphism sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.h1 
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="text-2xl font-bold text-white"
            >
              AtmosVision
            </motion.h1>
            
            <SearchBar />
            
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="flex gap-4"
            >
              <button
                onClick={() => setPage('map')}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Map />
              </button>
              <button
                onClick={() => setPage('forecast')}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Calendar />
              </button>
            </motion.div>
          </div>
        </header>

        {/* Main Content */}
        <main>
          <WeatherDashboard />
        </main>
      </div>
    </>
  )
}