import { lazy, Suspense } from 'react'
import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom'
import { PhilosopherProvider } from './context/PhilosopherContext'
import { ThemeProvider } from './context/ThemeContext'
import MenuPage from './pages/MenuPage'
import {
  AboutPageSkeleton,
  MapPageSkeleton,
  SettingsPageSkeleton,
} from './components/Skeleton'
import { ErrorBoundary } from './components/ErrorBoundary'
import OfflineBanner from './components/OfflineBanner'

const basePath = import.meta.env.BASE_URL

const MapPage = lazy(() => import('./pages/MapPage'))
const SettingsPage = lazy(() => import('./pages/SettingsPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <PhilosopherProvider>
          <Router basename={basePath === '/' ? undefined : basePath.slice(0, -1)}>
            <a href="#main-content" className="skip-link">
              İçeriğe atla
            </a>
            <OfflineBanner />
            <Routes>
              <Route path="/" element={<MenuPage />} />
              <Route
                path="/map"
                element={
                  <ErrorBoundary fallbackTitle="Harita yüklenemedi">
                    <Suspense fallback={<MapPageSkeleton />}>
                      <MapPage />
                    </Suspense>
                  </ErrorBoundary>
                }
              />
              <Route
                path="/settings"
                element={
                  <Suspense fallback={<SettingsPageSkeleton />}>
                    <SettingsPage />
                  </Suspense>
                }
              />
              <Route
                path="/about"
                element={
                  <Suspense fallback={<AboutPageSkeleton />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </PhilosopherProvider>
      </ThemeProvider>
    </ErrorBoundary>
  )
}

export default App
