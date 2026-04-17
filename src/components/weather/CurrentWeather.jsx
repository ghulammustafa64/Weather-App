import React from 'react'
import { motion } from 'framer-motion'
import { Droplets, Wind, Thermometer, Sunrise, Sunset } from 'lucide-react'
import { format } from 'date-fns'

export const CurrentWeather = ({ data }) => {
  if (!data) return null

  return (
    <motion.div
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="weather-card"
    >
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          {data.city || 'Current Location'}
        </h2>
        <p className="text-white/60 mb-8">
          {format(new Date(), 'EEEE, MMMM do')}
        </p>
        
        <div className="flex justify-center items-center gap-8 mb-8">
          <img
            src={`https://openweathermap.org/img/wn/${data.icon || '01d'}@4x.png`}
            alt={data.condition}
            className="w-32 h-32"
          />
          <div>
            <div className="text-7xl font-bold text-white">
              {data.temp}°
            </div>
            <p className="text-white/80 text-xl mt-2">
              Feels like {data.feelsLike || data.temp}°
            </p>
          </div>
        </div>
        
        <p className="text-white/80 text-lg mb-6 capitalize">
          {data.description || data.condition}
        </p>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
          <div className="flex items-center gap-3 text-white">
            <Thermometer className="w-5 h-5 text-white/60" />
            <span>Pressure: {data.pressure || 1013} hPa</span>
          </div>
          <div className="flex items-center gap-3 text-white">
            <Droplets className="w-5 h-5 text-white/60" />
            <span>Humidity: {data.humidity || 65}%</span>
          </div>
          <div className="flex items-center gap-3 text-white">
            <Wind className="w-5 h-5 text-white/60" />
            <span>Wind: {data.windSpeed || 5} m/s</span>
          </div>
          <div className="flex items-center gap-3 text-white">
            <Sunrise className="w-5 h-5 text-white/60" />
            <span>UV Index: {data.uvIndex || 5}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}