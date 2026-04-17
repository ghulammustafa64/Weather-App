import React, { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const MapController = ({ center, zoom }) => {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [center, zoom, map])
  return null
}

export const InteractiveMap = ({ location, onLocationSelect }) => {
  const [mapLayer, setMapLayer] = useState('temperature')
  
  const getTileLayer = () => {
    switch(mapLayer) {
      case 'temperature':
        return 'https://tile.openweathermap.org/map/temp_new/{z}/{x}/{y}.png?appid={apiKey}'
      case 'precipitation':
        return 'https://tile.openweathermap.org/map/precipitation_new/{z}/{x}/{y}.png?appid={apiKey}'
      case 'clouds':
        return 'https://tile.openweathermap.org/map/clouds_new/{z}/{x}/{y}.png?appid={apiKey}'
      case 'wind':
        return 'https://tile.openweathermap.org/map/wind_new/{z}/{x}/{y}.png?appid={apiKey}'
      default:
        return 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    }
  }

  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[location.lat, location.lon]}
        zoom={10}
        style={{ height: '100%', width: '100%' }}
        className="rounded-2xl"
      >
        <TileLayer
          url={getTileLayer()}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        />
        <Marker
          position={[location.lat, location.lon]}
          draggable={true}
          eventHandlers={{
            dragend: (e) => {
              const marker = e.target
              const position = marker.getLatLng()
              onLocationSelect({ lat: position.lat, lon: position.lng })
            }
          }}
        >
          <Popup>
            {location.name || 'Selected Location'}
          </Popup>
        </Marker>
        <MapController center={[location.lat, location.lon]} zoom={10} />
      </MapContainer>
      
      {/* Layer Controls */}
      <div className="absolute top-4 right-4 glass-morphism p-2 z-[1000]">
        <div className="flex flex-col gap-2">
          {['temperature', 'precipitation', 'clouds', 'wind'].map(layer => (
            <button
              key={layer}
              onClick={() => setMapLayer(layer)}
              className={`px-4 py-2 rounded-lg text-sm capitalize transition-colors ${
                mapLayer === layer 
                  ? 'bg-white/20 text-white' 
                  : 'text-white/60 hover:bg-white/10'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}