import React, { createContext, useContext, useState, useCallback } from 'react'

const MapContext = createContext()

export const useMap = () => {
  const context = useContext(MapContext)
  if (!context) {
    throw new Error('useMap must be used within MapProvider')
  }
  return context
}

export const MapProvider = ({ children }) => {
  const [mapInstance, setMapInstance] = useState(null)
  const [activeLayer, setActiveLayer] = useState('temperature')
  const [mapCenter, setMapCenter] = useState({ lat: 51.5074, lon: -0.1278 })
  const [mapZoom, setMapZoom] = useState(10)
  const [markers, setMarkers] = useState([])
  const [selectedMarker, setSelectedMarker] = useState(null)
  const [showHeatmap, setShowHeatmap] = useState(false)
  const [mapStyle, setMapStyle] = useState('dark')

  const mapLayers = {
    temperature: {
      name: 'Temperature',
      visible: true,
      opacity: 0.7,
      colorScheme: 'hot'
    },
    precipitation: {
      name: 'Precipitation',
      visible: false,
      opacity: 0.6,
      colorScheme: 'blue'
    },
    clouds: {
      name: 'Cloud Cover',
      visible: false,
      opacity: 0.5,
      colorScheme: 'gray'
    },
    wind: {
      name: 'Wind Speed',
      visible: false,
      opacity: 0.6,
      colorScheme: 'cyan'
    }
  }

  const addMarker = useCallback((marker) => {
    setMarkers(prev => [...prev, { ...marker, id: Date.now() }])
  }, [])

  const removeMarker = useCallback((markerId) => {
    setMarkers(prev => prev.filter(m => m.id !== markerId))
  }, [])

  const clearMarkers = useCallback(() => {
    setMarkers([])
    setSelectedMarker(null)
  }, [])

  const centerMap = useCallback((lat, lon, zoom = 12) => {
    setMapCenter({ lat, lon })
    setMapZoom(zoom)
  }, [])

  const toggleLayer = useCallback((layerName) => {
    setActiveLayer(prev => prev === layerName ? null : layerName)
  }, [])

  const updateLayerOpacity = useCallback((layerName, opacity) => {
    if (mapLayers[layerName]) {
      mapLayers[layerName].opacity = opacity
    }
  }, [])

  const value = {
    mapInstance,
    setMapInstance,
    activeLayer,
    setActiveLayer,
    mapCenter,
    setMapCenter,
    mapZoom,
    setMapZoom,
    markers,
    selectedMarker,
    setSelectedMarker,
    showHeatmap,
    setShowHeatmap,
    mapStyle,
    setMapStyle,
    mapLayers,
    addMarker,
    removeMarker,
    clearMarkers,
    centerMap,
    toggleLayer,
    updateLayerOpacity
  }

  return (
    <MapContext.Provider value={value}>
      {children}
    </MapContext.Provider>
  )
}