import React from 'react'
import { motion } from 'framer-motion'
import { ZoomIn, ZoomOut, RotateCcw, Crosshair } from 'lucide-react'

export const MapControls = ({ onZoomIn, onZoomOut, onReset, onLocate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="absolute bottom-20 left-4 z-[1000] flex flex-col gap-2"
    >
      <button
        onClick={onZoomIn}
        className="p-3 glass-morphism text-white hover:bg-white/20 transition-all rounded-lg"
        title="Zoom In"
      >
        <ZoomIn className="w-5 h-5" />
      </button>
      
      <button
        onClick={onZoomOut}
        className="p-3 glass-morphism text-white hover:bg-white/20 transition-all rounded-lg"
        title="Zoom Out"
      >
        <ZoomOut className="w-5 h-5" />
      </button>
      
      <button
        onClick={onReset}
        className="p-3 glass-morphism text-white hover:bg-white/20 transition-all rounded-lg"
        title="Reset View"
      >
        <RotateCcw className="w-5 h-5" />
      </button>
      
      <button
        onClick={onLocate}
        className="p-3 glass-morphism text-white hover:bg-white/20 transition-all rounded-lg"
        title="My Location"
      >
        <Crosshair className="w-5 h-5" />
      </button>
    </motion.div>
  )
}