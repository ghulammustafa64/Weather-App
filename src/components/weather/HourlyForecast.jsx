import React from 'react'
import { motion } from 'framer-motion'

export const HourlyForecast = ({ data }) => {
  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="weather-card"
    >
      <h3 className="text-xl font-semibold text-white mb-4">Hourly Forecast</h3>
      
      <div className="overflow-x-auto">
        <div className="flex gap-6 min-w-max">
          {data.map((hour, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
              className="text-center"
            >
              <p className="text-white/60 text-sm">
                {hour.time === 0 ? '12 AM' : hour.time === 12 ? '12 PM' : hour.time > 12 ? `${hour.time - 12} PM` : `${hour.time} AM`}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${hour.icon}.png`}
                alt={hour.condition}
                className="w-12 h-12 mx-auto my-2"
              />
              <p className="text-white font-bold">{hour.temp}°</p>
              <p className="text-white/60 text-xs">{hour.precipitation}% rain</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}