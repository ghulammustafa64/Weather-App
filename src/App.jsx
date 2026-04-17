import React, { Suspense, lazy } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster } from 'react-hot-toast'
import { WeatherProvider } from './context/WeatherContext'
import { ThemeProvider } from './context/ThemeContext'
import LoadingSpinner from './components/ui/LoadingSpinner'
import ErrorBoundary from './components/ui/ErrorBoundary'

// Lazy load pages for performance
const HomePage = lazy(() => import('./pages/HomePage'))
const MapPage = lazy(() => import('./pages/MapPage'))
const ForecastPage = lazy(() => import('./pages/ForecastPage'))

function App() {
  const [currentPage, setCurrentPage] = React.useState('home')

  const pageVariants = {
    initial: { opacity: 0, x: -100 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 100 }
  }

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <WeatherProvider>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(0, 0, 0, 0.8)',
                color: '#fff',
                backdropFilter: 'blur(10px)',
              },
            }}
          />
          
          <div className="min-h-screen">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.3 }}
              >
                <Suspense fallback={<LoadingSpinner />}>
                  {currentPage === 'home' && <HomePage setPage={setCurrentPage} />}
                  {currentPage === 'map' && <MapPage setPage={setCurrentPage} />}
                  {currentPage === 'forecast' && <ForecastPage setPage={setCurrentPage} />}
                </Suspense>
              </motion.div>
            </AnimatePresence>
          </div>
        </WeatherProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App