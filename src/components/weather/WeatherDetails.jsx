import React from 'react'
import { motion } from 'framer-motion'
import { 
  Gauge, 
  Eye, 
  Sun, 
  Sunset, 
  Wind, 
  Droplets, 
  Thermometer,
  Compass
} from 'lucide-react'

export const WeatherDetails = ({ data }) => {
  const details = [
    {
      icon: <Thermometer className="w-5 h-5" />,
      label: 'Feels Like',
      value: `${data.feelsLike || data.temp}°C`,
      color: 'text-orange-400'
    },
    {
      icon: <Droplets className="w-5 h-5" />,
      label: 'Humidity',
      value: `${data.humidity || 65}%`,
      color: 'text-blue-400'
    },
    {
      icon: <Wind className="w-5 h-5" />,
      label: 'Wind Speed',
      value: `${data.windSpeed || 5} m/s`,
      color: 'text-cyan-400'
    },
    {
      icon: <Compass className="w-5 h-5" />,
      label: 'Wind Direction',
      value: `${data.windDeg || 180}°`,
      color: 'text-green-400'
    },
    {
      icon: <Gauge className="w-5 h-5" />,
      label: 'Pressure',
      value: `${data.pressure || 1013} hPa`,
      color: 'text-purple-400'
    },
    {
      icon: <Eye className="w-5 h-5" />,
      label: 'Visibility',
      value: `${data.visibility || 10} km`,
      color: 'text-yellow-400'
    },
    {
      icon: <Sun className="w-5 h-5" />,
      label: 'UV Index',
      value: data.uvIndex || 5,
      color: 'text-red-400'
    }
  ]

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="weather-card"
    >
      <h3 className="text-xl font-semibold text-white mb-4">Weather Details</h3>
      
      <div className="space-y-4">
        {details.map((detail, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.05 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className={`${detail.color}`}>
                {detail.icon}
              </div>
              <span className="text-white/80">{detail.label}</span>
            </div>
            <span className="text-white font-semibold">{detail.value}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}