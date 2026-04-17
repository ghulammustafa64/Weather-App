import React from 'react'
import { motion } from 'framer-motion'
import { Calendar, ChevronRight } from 'lucide-react'

export const WeeklyForecast = ({ data }) => {
  const getDayName = (dateString) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const date = new Date(dateString)
    return days[date.getDay()]
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="weather-card"
    >
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-white/60" />
        <h3 className="text-xl font-semibold text-white">7-Day Forecast</h3>
      </div>

      <div className="space-y-3">
        {data.map((day, index) => (
          <motion.div
            key={index}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
          >
            <div className="flex-1">
              <p className="text-white font-medium">
                {index === 0 ? 'Today' : getDayName(day.date)}
              </p>
              <p className="text-white/60 text-sm">{day.date}</p>
            </div>

            <div className="flex items-center gap-4">
              <img
                src={`https://openweathermap.org/img/wn/${day.icon}.png`}
                alt={day.condition}
                className="w-10 h-10"
              />
              <div className="text-right">
                <p className="text-white font-bold">{day.maxTemp}°</p>
                <p className="text-white/60 text-sm">{day.minTemp}°</p>
              </div>
              <ChevronRight className="w-4 h-4 text-white/40 group-hover:text-white/80 transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}