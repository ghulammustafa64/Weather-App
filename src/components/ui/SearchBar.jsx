import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Loader2 } from 'lucide-react'
import { useDebounce } from '../../hooks/useDebounce'
import { weatherService } from '../../services/weatherService'
import { useWeather } from '../../context/WeatherContext'

export const SearchBar = () => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const debouncedQuery = useDebounce(query, 300)
  const { searchLocation, fetchWeather } = useWeather()

  React.useEffect(() => {
    if (debouncedQuery.length > 2) {
      searchLocations()
    } else {
      setSuggestions([])
    }
  }, [debouncedQuery])

  const searchLocations = async () => {
    setIsLoading(true)
    try {
      const results = await weatherService.searchLocation(debouncedQuery)
      setSuggestions(results)
      setShowSuggestions(true)
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelect = async (location) => {
    setQuery(`${location.name}, ${location.country}`)
    setShowSuggestions(false)
    await fetchWeather(location)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (query.trim()) {
      await searchLocation(query)
      setShowSuggestions(false)
    }
  }

  return (
    <div className="relative w-full max-w-md">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          placeholder="Search any city..."
          className="w-full px-4 py-3 pl-12 pr-10 text-white bg-white/10 backdrop-blur-md border border-white/20 rounded-xl focus:outline-none focus:border-white/40 transition-all duration-300"
        />
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 w-4 h-4" />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2"
          >
            <X className="text-white/60 w-4 h-4 hover:text-white transition-colors" />
          </button>
        )}
        {isLoading && (
          <Loader2 className="absolute right-4 top-1/2 transform -translate-y-1/2 animate-spin text-white/60 w-4 h-4" />
        )}
      </form>

      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden z-50"
          >
            {suggestions.map((location, index) => (
              <button
                key={`${location.lat}-${location.lon}`}
                onClick={() => handleSelect(location)}
                className="w-full px-4 py-3 text-left text-white hover:bg-white/10 transition-colors"
              >
                <div className="font-medium">{location.name}</div>
                <div className="text-sm text-white/60">
                  {location.state ? `${location.state}, ` : ''}{location.country}
                </div>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}