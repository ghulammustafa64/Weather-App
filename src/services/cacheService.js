import { CONFIG } from '../config'

class CacheService {
  constructor() {
    this.cache = new Map()
  }

  set(key, data) {
    const item = {
      data,
      timestamp: Date.now(),
    }
    this.cache.set(key, item)
    
    // Auto cleanup after duration
    setTimeout(() => {
      if (this.cache.has(key)) {
        const cached = this.cache.get(key)
        if (Date.now() - cached.timestamp > CONFIG.CACHE.DURATION) {
          this.cache.delete(key)
        }
      }
    }, CONFIG.CACHE.DURATION)
  }

  get(key) {
    const item = this.cache.get(key)
    if (!item) return null
    
    const isExpired = Date.now() - item.timestamp > CONFIG.CACHE.DURATION
    if (isExpired) {
      this.cache.delete(key)
      return null
    }
    
    return item.data
  }

  clear() {
    this.cache.clear()
  }

  remove(key) {
    this.cache.delete(key)
  }
}

export const cacheService = new CacheService()