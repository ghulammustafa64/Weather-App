import { format } from 'date-fns'

export const debounce = (func, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

export const throttle = (func, limit) => {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => inThrottle = false, limit)
    }
  }
}

export const getWindDirection = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW']
  const index = Math.round(degrees / 22.5) % 16
  return directions[index]
}

export const getWeatherGradient = (condition) => {
  const gradients = {
    Clear: 'from-yellow-400 to-orange-500',
    Clouds: 'from-gray-400 to-gray-600',
    Rain: 'from-blue-600 to-indigo-800',
    Snow: 'from-blue-100 to-blue-300',
    Thunderstorm: 'from-gray-800 to-purple-900',
    Drizzle: 'from-blue-400 to-blue-600',
    Mist: 'from-gray-400 to-gray-600'
  }
  return gradients[condition] || 'from-purple-500 to-pink-500'
}

export const getWindSpeedDescription = (speed) => {
  if (speed < 1) return 'Calm'
  if (speed < 5) return 'Light breeze'
  if (speed < 11) return 'Gentle breeze'
  if (speed < 19) return 'Moderate breeze'
  if (speed < 28) return 'Fresh breeze'
  if (speed < 38) return 'Strong breeze'
  if (speed < 49) return 'High wind'
  if (speed < 61) return 'Gale'
  if (speed < 74) return 'Strong gale'
  return 'Storm'
}

export const getUVIndexDescription = (uvIndex) => {
  if (uvIndex <= 2) return 'Low'
  if (uvIndex <= 5) return 'Moderate'
  if (uvIndex <= 7) return 'High'
  if (uvIndex <= 10) return 'Very High'
  return 'Extreme'
}

export const formatTimeAgo = (timestamp) => {
  const seconds = Math.floor((Date.now() - timestamp) / 1000)
  const intervals = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60
  }
  
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit)
    if (interval >= 1) {
      return `${interval} ${unit}${interval === 1 ? '' : 's'} ago`
    }
  }
  return 'just now'
}

export const groupBy = (array, key) => {
  return array.reduce((result, item) => {
    const groupKey = item[key]
    if (!result[groupKey]) result[groupKey] = []
    result[groupKey].push(item)
    return result
  }, {})
}

export const isToday = (date) => {
  const today = new Date()
  return date.getDate() === today.getDate() &&
    date.getMonth() === today.getMonth() &&
    date.getFullYear() === today.getFullYear()
}