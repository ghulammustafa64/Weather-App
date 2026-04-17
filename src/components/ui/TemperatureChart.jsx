import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  ComposedChart
} from 'recharts'

export const TemperatureChart = ({ data, title }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-morphism p-3">
          <p className="text-white text-sm">{label}</p>
          <p className="text-white font-bold">
            Temp: {payload[0].value}°
          </p>
          {payload[1] && (
            <p className="text-white/80 text-sm">
              Rain: {payload[1].value}%
            </p>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <div className="weather-card">
      <h3 className="text-xl font-semibold text-white mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data}>
          <defs>
            <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff6b6b" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#ff6b6b" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
          <XAxis dataKey="time" stroke="#ffffff60" />
          <YAxis yAxisId="left" stroke="#ffffff60" />
          <YAxis yAxisId="right" orientation="right" stroke="#ffffff60" />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="temp"
            stroke="#ff6b6b"
            fill="url(#tempGradient)"
            yAxisId="left"
          />
          <Line
            type="monotone"
            dataKey="precipitation"
            stroke="#4ecdc4"
            yAxisId="right"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}