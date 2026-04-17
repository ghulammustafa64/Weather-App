import React, { createContext, useContext, useState, useEffect } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ThemeContext = createContext()

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useLocalStorage('theme', 'dark')
  const [weatherTheme, setWeatherTheme] = useState('default')

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  const updateWeatherTheme = (weatherCondition) => {
    const themeMap = {
      Clear: 'sunny',
      Clouds: 'cloudy',
      Rain: 'rainy',
      Snow: 'snowy',
      Thunderstorm: 'stormy',
      Drizzle: 'rainy',
      Mist: 'foggy',
    }
    setWeatherTheme(themeMap[weatherCondition] || 'default')
  }

  return (
    <ThemeContext.Provider value={{ theme, weatherTheme, toggleTheme, updateWeatherTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}