import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Layers, MapPin, ZoomIn, ZoomOut } from 'lucide-react'
import { InteractiveMap } from '../components/map/InteractiveMap'
import { MapControls } from '../components/map/MapControls'
import MapLayers from '../components/map/MapLayers'  // Changed this line
import { useWeather } from '../context/WeatherContext'
import { AnimatedBackground } from '../components/ui/AnimatedBackground'

export default function MapPage({ setPage }) {
  const { selectedLocation, weatherData } = useWeather()
  const [showLayers, setShowLayers] = useState(false)
  const [activeLayer, setActiveLayer] = useState('temperature')

  return (
    <>
      <AnimatedBackground weatherCondition={weatherData?.condition} />
      
      <div className="fixed inset-0 flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="absolute top-0 left-0 right-0 z-20 glass-morphism m-4"
        >
          <div className="container mx-auto px-4 py-3 flex justify-between items-center">
            <button
              onClick={() => setPage('home')}
              className="flex items-center gap-2 text-white hover:bg-white/10 px-4 py-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            
            <h1 className="text-xl font-bold text-white">Interactive Weather Map</h1>
            
            <div className="flex gap-2">
              <button
                onClick={() => setShowLayers(!showLayers)}
                className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
              >
                <Layers className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.header>

        {/* Map Container */}
        <div className="flex-1 relative mt-20">
          <InteractiveMap 
            location={selectedLocation}
            activeLayer={activeLayer}
            onLayerChange={setActiveLayer}
          />
          
          {/* Map Controls */}
          <MapControls 
            onZoomIn={() => {}}
            onZoomOut={() => {}}
            onReset={() => {}}
          />
          
          {/* Layers Panel */}
          {showLayers && (
            <MapLayers 
              activeLayer={activeLayer}
              onLayerChange={setActiveLayer}
              onClose={() => setShowLayers(false)}
            />
          )}
        </div>

        {/* Location Info */}
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="absolute bottom-4 left-1/2 transform -translate-x-1/2 glass-morphism px-6 py-3 z-20"
        >
          <div className="flex items-center gap-2 text-white">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">
              {selectedLocation?.name || 'Selected Location'}
            </span>
          </div>
        </motion.div>
      </div>
    </>
  )
}