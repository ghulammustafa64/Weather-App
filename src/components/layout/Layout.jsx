import React from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { AnimatedBackground } from '../ui/AnimatedBackground'
import { useWeather } from '../../context/WeatherContext'

export const Layout = ({ children, currentPage, setPage }) => {
  const { weatherData } = useWeather()

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatedBackground weatherCondition={weatherData?.condition} />
      <Header currentPage={currentPage} setPage={setPage} />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}