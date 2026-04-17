import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { weatherService } from '../services/weatherService'

export const useForecast = (lat, lon) => {
  const [hourlyForecast, setHourlyForecast] = useState([])
  const [dailyForecast, setDailyForecast] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { data, isLoading, isError } = useQuery({
    queryKey: ['forecast', lat, lon],
    queryFn: () => weatherService.getForecast(lat, lon),
    enabled: !!lat && !!lon,
    staleTime: 5 * 60 * 1000,
  })

  useEffect(() => {
    if (data) {
      setHourlyForecast(data.hourly || [])
      setDailyForecast(data.daily || [])
      setLoading(false)
    }
  }, [data])

  useEffect(() => {
    if (isLoading) setLoading(true)
    if (isError) {
      setError('Failed to load forecast data')
      setLoading(false)
    }
  }, [isLoading, isError])

  const getForecastForDay = (dayIndex) => {
    return dailyForecast[dayIndex] || null
  }

  const getForecastForHour = (hourIndex) => {
    return hourlyForecast[hourIndex] || null
  }

  const getAverageTemp = () => {
    if (!dailyForecast.length) return 0
    const sum = dailyForecast.reduce((acc, day) => acc + day.maxTemp, 0)
    return Math.round(sum / dailyForecast.length)
  }

  const getHottestDay = () => {
    if (!dailyForecast.length) return null
    return dailyForecast.reduce((hottest, day) => 
      day.maxTemp > hottest.maxTemp ? day : hottest
    , dailyForecast[0])
  }

  const getColdestDay = () => {
    if (!dailyForecast.length) return null
    return dailyForecast.reduce((coldest, day) => 
      day.minTemp < coldest.minTemp ? day : coldest
    , dailyForecast[0])
  }

  const getRainyDays = () => {
    return dailyForecast.filter(day => day.precipitation > 50).length
  }

  return {
    hourlyForecast,
    dailyForecast,
    loading,
    error,
    getForecastForDay,
    getForecastForHour,
    getAverageTemp,
    getHottestDay,
    getColdestDay,
    getRainyDays
  }
}