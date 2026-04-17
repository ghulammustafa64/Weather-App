import { useQuery } from '@tanstack/react-query'
import { weatherService } from '../services/weatherService'

export const useWeather = (lat, lon) => {
  return useQuery({
    queryKey: ['weather', lat, lon],
    queryFn: () => weatherService.getCurrentWeather(lat, lon),
    enabled: !!lat && !!lon,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  })
}

export const useForecast = (lat, lon) => {
  return useQuery({
    queryKey: ['forecast', lat, lon],
    queryFn: () => weatherService.getForecast(lat, lon),
    enabled: !!lat && !!lon,
    staleTime: 5 * 60 * 1000,
    retry: 1,
  })
}