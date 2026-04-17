import React from 'react'
import { motion } from 'framer-motion'

export const AnimatedBackground = ({ weatherCondition }) => {
  const getBackgroundGradient = () => {
    switch (weatherCondition) {
      case 'Clear':
        return 'bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500'
      case 'Clouds':
        return 'bg-gradient-to-br from-gray-400 via-gray-600 to-gray-800'
      case 'Rain':
        return 'bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800'
      case 'Snow':
        return 'bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300'
      case 'Thunderstorm':
        return 'bg-gradient-to-br from-gray-800 via-purple-900 to-black'
      default:
        return 'bg-gradient-to-br from-purple-500 via-pink-500 to-red-500'
    }
  }

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <motion.div
        className={`absolute inset-0 ${getBackgroundGradient()}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}