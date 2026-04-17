export const formatTemperature = (temp, unit = 'metric') => {
  const symbol = unit === 'metric' ? '°C' : '°F'
  return `${Math.round(temp)}${symbol}`
}

export const formatWindSpeed = (speed, unit = 'metric') => {
  const speedUnit = unit === 'metric' ? 'm/s' : 'mph'
  return `${speed.toFixed(1)} ${speedUnit}`
}

export const formatDistance = (distance, unit = 'metric') => {
  const distanceUnit = unit === 'metric' ? 'km' : 'mi'
  return `${distance.toFixed(1)} ${distanceUnit}`
}

export const formatPressure = (pressure, unit = 'hPa') => {
  return `${pressure} ${unit}`
}

export const formatHumidity = (humidity) => {
  return `${humidity}%`
}

export const formatVisibility = (visibility, unit = 'metric') => {
  const distance = unit === 'metric' ? visibility : visibility * 0.621371
  const distanceUnit = unit === 'metric' ? 'km' : 'mi'
  return `${distance.toFixed(1)} ${distanceUnit}`
}

export const formatPrecipitation = (precipitation, unit = 'mm') => {
  return `${precipitation.toFixed(1)} ${unit}`
}

export const formatDate = (timestamp, format = 'PPP') => {
  return new Date(timestamp).toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const formatTime = (timestamp, format = 'p') => {
  return new Date(timestamp).toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit'
  })
}

export const formatNumber = (number, decimals = 0) => {
  return number.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
}

export const formatPercentage = (value, decimals = 0) => {
  return `${value.toFixed(decimals)}%`
}

export const capitalizeFirstLetter = (string) => {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
}

export const truncateString = (string, maxLength = 50) => {
  if (string.length <= maxLength) return string
  return string.slice(0, maxLength) + '...'
}