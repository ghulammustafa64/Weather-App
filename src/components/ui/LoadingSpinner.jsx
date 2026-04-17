import React from 'react'
import { motion } from 'framer-motion'

const LoadingSpinner = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.3 }}
        className="glass-morphism p-8 rounded-2xl flex flex-col items-center"
      >
        <div className="relative">
          <motion.div
            className="w-16 h-16 border-4 border-white/20 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              className="w-16 h-16 border-4 border-white border-t-transparent rounded-full absolute top-0 left-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-white font-medium"
        >
          Loading weather data...
        </motion.p>
      </motion.div>
    </div>
  )
}

export default LoadingSpinner