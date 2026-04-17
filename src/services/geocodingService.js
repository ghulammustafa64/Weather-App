import apiClient from './apiClient'
import { CONFIG } from '../config'
import { cacheService } from './cacheService'

class GeocodingService {
  async searchLocation(query) {
    const cacheKey = `geocode_${query}`
    const cached = cacheService.get(cacheKey)
    
    if (cached) {
      return cached
    }

    try {
      const response = await apiClient.get(`${CONFIG.API.OPENWEATHER.GEO_URL}/direct`, {
        params: {
          q: query,
          limit: 10
        }
      })

      const locations = response.data.map(location => ({
        name: location.name,
        country: location.country,
        state: location.state,
        lat: location.lat,
        lon: location.lon,
        fullName: [location.name, location.state, location.country]
          .filter(Boolean)
          .join(', ')
      }))

      cacheService.set(cacheKey, locations)
      return locations
    } catch (error) {
      console.error('Geocoding error:', error)
      throw new Error('Failed to search location')
    }
  }

  async reverseGeocode(lat, lon) {
    const cacheKey = `reverse_${lat}_${lon}`
    const cached = cacheService.get(cacheKey)
    
    if (cached) {
      return cached
    }

    try {
      const response = await apiClient.get(`${CONFIG.API.OPENWEATHER.GEO_URL}/reverse`, {
        params: { lat, lon, limit: 1 }
      })

      if (response.data && response.data.length > 0) {
        const location = response.data[0]
        const result = {
          name: location.name,
          country: location.country,
          state: location.state,
          lat,
          lon,
          fullName: [location.name, location.state, location.country]
            .filter(Boolean)
            .join(', ')
        }
        
        cacheService.set(cacheKey, result)
        return result
      }
      
      throw new Error('Location not found')
    } catch (error) {
      console.error('Reverse geocoding error:', error)
      throw new Error('Failed to get location name')
    }
  }

  async getNearbyLocations(lat, lon, radius = 10) {
    const cacheKey = `nearby_${lat}_${lon}_${radius}`
    const cached = cacheService.get(cacheKey)
    
    if (cached) {
      return cached
    }

    // This would typically use a different API endpoint
    // For now, returning mock data
    const mockLocations = [
      { name: 'Nearby City 1', distance: 5 },
      { name: 'Nearby City 2', distance: 8 }
    ]

    cacheService.set(cacheKey, mockLocations)
    return mockLocations
  }
}

export const geocodingService = new GeocodingService()