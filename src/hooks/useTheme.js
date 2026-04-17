import { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'

export const useTheme = () => {
  const context = useContext(ThemeContext)
  
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  
  return context
}

// Additional theme utilities
export const useWeatherTheme = (weatherCondition) => {
  const { updateWeatherTheme } = useTheme()
  
  useEffect(() => {
    if (weatherCondition) {
      updateWeatherTheme(weatherCondition)
    }
  }, [weatherCondition, updateWeatherTheme])
}

export const useDynamicBackground = (weatherCondition) => {
  const getBackgroundClass = () => {
    const backgrounds = {
      Clear: 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500',
      Clouds: 'bg-gradient-to-br from-gray-400 via-gray-600 to-gray-800',
      Rain: 'bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800',
      Snow: 'bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300',
      Thunderstorm: 'bg-gradient-to-br from-gray-800 via-purple-900 to-black',
      Drizzle: 'bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600',
      Mist: 'bg-gradient-to-br from-gray-400 via-gray-500 to-gray-600'
    }
    
    return backgrounds[weatherCondition] || 'bg-gradient-to-br from-purple-500 via-pink-500 to-red-500'
  }
  
  return getBackgroundClass()
}