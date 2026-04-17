import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export const ParticleEffect = ({ weatherCondition, count = 100 }) => {
  const containerRef = useRef(null)

  const getParticleType = () => {
    switch(weatherCondition) {
      case 'Rain':
        return '💧'
      case 'Snow':
        return '❄️'
      case 'Clear':
        return '✨'
      case 'Clouds':
        return '☁️'
      default:
        return '●'
    }
  }

  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 5,
    delay: Math.random() * 5,
    size: Math.random() * 4 + 2,
    opacity: Math.random() * 0.5 + 0.2
  }))

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map(particle => (
        <motion.div
          key={particle.id}
          className="absolute"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: `${particle.size}px`,
            opacity: particle.opacity
          }}
          animate={{
            y: ['0vh', '100vh'],
            x: [`${Math.random() * 20 - 10}%`, `${Math.random() * 20 - 10}%`],
            rotate: [0, 360]
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'linear'
          }}
        >
          {getParticleType()}
        </motion.div>
      ))}
    </div>
  )
}