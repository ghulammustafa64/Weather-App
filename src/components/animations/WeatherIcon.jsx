import React from 'react'
import { motion } from 'framer-motion'
import { Sun, Cloud, CloudRain, CloudSnow, CloudLightning, Wind } from 'lucide-react'

export const WeatherIcon = ({ condition, size = 48, animated = true }) => {
  const getIcon = () => {
    switch(condition?.toLowerCase()) {
      case 'clear':
        return Sun
      case 'clouds':
        return Cloud
      case 'rain':
        return CloudRain
      case 'snow':
        return CloudSnow
      case 'thunderstorm':
        return CloudLightning
      case 'wind':
        return Wind
      default:
        return Sun
    }
  }

  const IconComponent = getIcon()

  const animations = {
    sun: {
      animate: { rotate: [0, 360] },
      transition: { duration: 20, repeat: Infinity, ease: 'linear' }
    },
    cloud: {
      animate: { x: [-5, 5, -5] },
      transition: { duration: 3, repeat: Infinity }
    },
    rain: {
      animate: { y: [0, 10, 0] },
      transition: { duration: 1, repeat: Infinity }
    },
    snow: {
      animate: { rotate: [0, 360], y: [0, 5, 0] },
      transition: { duration: 2, repeat: Infinity }
    }
  }

  const getAnimation = () => {
    if (!animated) return {}
    
    switch(condition?.toLowerCase()) {
      case 'clear':
        return animations.sun
      case 'clouds':
        return animations.cloud
      case 'rain':
        return animations.rain
      case 'snow':
        return animations.snow
      default:
        return {}
    }
  }

  return (
    <motion.div {...getAnimation()}>
      <IconComponent 
        size={size} 
        className="text-white"
        strokeWidth={1.5}
      />
    </motion.div>
  )
}