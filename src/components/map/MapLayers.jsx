import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Thermometer, CloudRain, Cloud, Wind } from 'lucide-react'

export const MapLayers = ({ activeLayer, onLayerChange, onClose }) => {
  const layers = [
    { id: 'temperature', label: 'Temperature', icon: Thermometer, color: 'text-orange-400' },
    { id: 'precipitation', label: 'Precipitation', icon: CloudRain, color: 'text-blue-400' },
    { id: 'clouds', label: 'Cloud Cover', icon: Cloud, color: 'text-gray-400' },
    { id: 'wind', label: 'Wind Speed', icon: Wind, color: 'text-cyan-400' }
  ]

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 100 }}
        className="absolute top-20 right-4 z-[1000] glass-morphism p-4 min-w-[200px]"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-white font-semibold">Map Layers</h3>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          {layers.map(layer => (
            <button
              key={layer.id}
              onClick={() => onLayerChange(layer.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                activeLayer === layer.id
                  ? 'bg-white/20 text-white'
                  : 'text-white/60 hover:bg-white/10 hover:text-white'
              }`}
            >
              <layer.icon className={`w-4 h-4 ${layer.color}`} />
              <span className="text-sm">{layer.label}</span>
              {activeLayer === layer.id && (
                <motion.div
                  layoutId="activeLayer"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                />
              )}
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

// Default export bhi add karo
export default MapLayers