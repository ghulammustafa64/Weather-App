import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Activity } from 'lucide-react'

export const WeatherTrends = ({ forecast }) => {
  const calculateTrend = () => {
    if (!forecast?.daily || forecast.daily.length < 2) return null
    
    const temps = forecast.daily.map(day => day.maxTemp)
    const avgTemp = temps.reduce((a, b) => a + b, 0) / temps.length
    const trend = temps[temps.length - 1] - temps[0]
    
    return {
      direction: trend > 0 ? 'warming' : 'cooling',
      magnitude: Math.abs(trend),
      average: Math.round(avgTemp),
      highest: Math.max(...temps),
      lowest: Math.min(...temps)
    }
  }

  const trend = calculateTrend()
  
  if (!trend) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="weather-card"
    >
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-white/60" />
        <h3 className="text-xl font-semibold text-white">Weather Trends</h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-3 rounded-lg bg-white/5">
          <div className="flex items-center justify-center gap-1 mb-2">
            {trend.direction === 'warming' ? (
              <TrendingUp className="w-4 h-4 text-red-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-blue-400" />
            )}
            <span className="text-white/80 text-sm">Temperature Trend</span>
          </div>
          <p className="text-2xl text-white font-bold">
            {trend.magnitude}°{trend.direction === 'warming' ? '↑' : '↓'}
          </p>
          <p className="text-white/60 text-xs mt-1">Over next 7 days</p>
        </div>

        <div className="text-center p-3 rounded-lg bg-white/5">
          <div className="mb-2">
            <span className="text-white/80 text-sm">Average Temp</span>
          </div>
          <p className="text-2xl text-white font-bold">{trend.average}°</p>
          <p className="text-white/60 text-xs mt-1">
            High: {trend.highest}° / Low: {trend.lowest}°
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-white/20">
        <p className="text-white/60 text-sm text-center">
          {trend.direction === 'warming' 
            ? 'Temperature expected to rise over the coming days' 
            : 'Cooler conditions expected in the coming days'}
        </p>
      </div>
    </motion.div>
  )
}