import React from 'react'
import { motion } from 'framer-motion'
import { Thermometer, Droplets, Wind, MapPin, Sun, Cloud, CloudRain, CloudSnow } from 'lucide-react'

export const WeatherCard = ({ data, onClick, isSelected }) => {
  const getWeatherIcon = (condition) => {
    const icons = {
      Clear: Sun,
      Sunny: Sun,
      Clouds: Cloud,
      Cloudy: Cloud,
      Rain: CloudRain,
      Drizzle: CloudRain,
      Snow: CloudSnow,
      Thunderstorm: CloudRain
    }
    const Icon = icons[condition] || Sun
    return <Icon className="w-8 h-8" />
  }

  const getWeatherGradient = (condition) => {
    const gradients = {
      Clear: 'from-yellow-400 to-orange-500',
      Sunny: 'from-yellow-400 to-orange-500',
      Clouds: 'from-gray-400 to-gray-600',
      Cloudy: 'from-gray-400 to-gray-600',
      Rain: 'from-blue-500 to-indigo-600',
      Drizzle: 'from-blue-400 to-blue-600',
      Snow: 'from-blue-200 to-blue-400',
      Thunderstorm: 'from-purple-600 to-pink-600'
    }
    return gradients[condition] || 'from-purple-500 to-pink-500'
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        relative overflow-hidden rounded-2xl cursor-pointer
        bg-gradient-to-br ${getWeatherGradient(data.condition)}
        ${isSelected ? 'ring-4 ring-white ring-opacity-50 shadow-2xl' : 'shadow-lg'}
        transition-all duration-300 w-full
      `}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />
      
      {/* Content */}
      <div className="relative p-5 text-white">
        {/* Location Header */}
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4 opacity-80" />
            <h3 className="font-semibold text-lg truncate">{data.city}</h3>
          </div>
          <div className="opacity-80">
            {getWeatherIcon(data.condition)}
          </div>
        </div>
        
        {/* Temperature */}
        <div className="mb-3">
          <div className="text-5xl font-bold">{data.temp}°</div>
          <div className="text-sm opacity-80 capitalize mt-1">{data.condition}</div>
        </div>
        
        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-1">
            <Thermometer className="w-3 h-3 opacity-70" />
            <span className="opacity-90">Feels {data.feelsLike}°</span>
          </div>
          <div className="flex items-center gap-1">
            <Droplets className="w-3 h-3 opacity-70" />
            <span className="opacity-90">{data.humidity}%</span>
          </div>
          <div className="flex items-center gap-1 col-span-2">
            <Wind className="w-3 h-3 opacity-70" />
            <span className="opacity-90">{data.windSpeed} m/s</span>
          </div>
        </div>
        
        {/* Time Stamp */}
        <div className="mt-3 pt-2 border-t border-white/20 text-xs opacity-60">
          {data.timestamp ? new Date(data.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}
        </div>
      </div>
    </motion.div>
  )
}   