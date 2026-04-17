import React from 'react'
import { motion } from 'framer-motion'
import { Map, Calendar, Sun, Moon, Compass } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { SearchBar } from '../ui/SearchBar'

export const Header = ({ currentPage, setPage }) => {
  const { theme, toggleTheme } = useTheme()

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: Compass },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'forecast', label: 'Forecast', icon: Calendar }
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="glass-morphism sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          {/* Logo */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="flex items-center gap-2"
          >
            <Compass className="w-8 h-8 text-white" />
            <h1 className="text-2xl font-bold text-white">AtmosVision</h1>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex gap-2"
          >
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                  currentPage === item.id
                    ? 'bg-white/20 text-white'
                    : 'text-white/60 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            ))}
          </motion.nav>

          {/* Search and Theme */}
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="flex-1 lg:flex-none">
              <SearchBar />
            </div>
            <button
              onClick={toggleTheme}
              className="p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}