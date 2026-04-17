export const isValidCoordinates = (lat, lon) => {
  return (
    typeof lat === 'number' &&
    typeof lon === 'number' &&
    lat >= -90 && lat <= 90 &&
    lon >= -180 && lon <= 180
  )
}

export const isValidTemperature = (temp) => {
  return typeof temp === 'number' && temp >= -100 && temp <= 100
}

export const isValidHumidity = (humidity) => {
  return typeof humidity === 'number' && humidity >= 0 && humidity <= 100
}

export const isValidPressure = (pressure) => {
  return typeof pressure === 'number' && pressure >= 800 && pressure <= 1100
}

export const isValidWindSpeed = (speed) => {
  return typeof speed === 'number' && speed >= 0 && speed <= 200
}

export const isValidUVIndex = (uvIndex) => {
  return typeof uvIndex === 'number' && uvIndex >= 0 && uvIndex <= 20
}

export const isValidCityName = (city) => {
  return typeof city === 'string' && city.length >= 2 && city.length <= 100
}

export const isValidCountryCode = (code) => {
  return typeof code === 'string' && /^[A-Z]{2}$/.test(code)
}

export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const isValidUrl = (url) => {
  try {
    new URL(url)
    return true
  } catch {
    return false
  }
}

export const validateApiResponse = (data, requiredFields) => {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid API response format')
  }
  
  for (const field of requiredFields) {
    if (!(field in data)) {
      throw new Error(`Missing required field: ${field}`)
    }
  }
  
  return true
}