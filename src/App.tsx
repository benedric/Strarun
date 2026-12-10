import { useCallback, useEffect, useState } from 'react'
import { AppLayout } from './components/layout/AppLayout'
import {
  getNavItemById,
  getPathFromRoute,
  getRouteFromPath,
} from './constants/navigation'
import { DashboardPage } from './pages/DashboardPage'
import { LandingPage } from './pages/LandingPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PacePredictor } from './pages/PacePredictor'
import { RaceStrategy } from './pages/RaceStrategy'
import { RunningGuide } from './pages/RunningGuide'
import { TrainingPlanner } from './pages/TrainingPlanner'
import { TrainingZones } from './pages/TrainingZones'
import { UpcomingModulePage } from './pages/UpcomingModulePage'
import type { AppRouteId, NavRouteId } from './types/navigation'

function App() {
  const [activeRoute, setActiveRoute] = useState<AppRouteId>(() =>
    getRouteFromPath(window.location.pathname),
  )

  useEffect(() => {
    const handlePopState = () => {
      setActiveRoute(getRouteFromPath(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    if (activeRoute === 'landing') {
      document.title = 'Strarun | Strategy of Running'
    } else if (activeRoute === 'not-found') {
      document.title = 'Strarun | Page Not Found'
    } else {
      const navItem = getNavItemById(activeRoute)
      document.title = `Strarun | ${navItem.pageTitle}`
    }
  }, [activeRoute])

  const handleNavigate = useCallback((route: AppRouteId) => {
    setActiveRoute(route)
    const targetPath = getPathFromRoute(route)
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleAppNavigate = useCallback(
    (route: NavRouteId) => {
      handleNavigate(route)
    },
    [handleNavigate],
  )

  if (activeRoute === 'landing') {
    return <LandingPage onNavigate={handleNavigate} />
  }

  if (activeRoute === 'not-found') {
    return (
      <NotFoundPage
        requestedPath={window.location.pathname}
        onNavigate={handleNavigate}
      />
    )
  }

  const currentNav = getNavItemById(activeRoute)

  return (
    <AppLayout activeRoute={activeRoute} onNavigate={handleAppNavigate}>
      {activeRoute === 'dashboard' ? (
        <DashboardPage onNavigate={handleAppNavigate} />
      ) : activeRoute === 'pace-predictor' ? (
        <PacePredictor />
      ) : activeRoute === 'race-strategy' ? (
        <RaceStrategy />
      ) : activeRoute === 'training-zones' ? (
        <TrainingZones />
      ) : activeRoute === 'training-planner' ? (
        <TrainingPlanner />
      ) : activeRoute === 'running-guide' ? (
        <RunningGuide />
      ) : (
        <UpcomingModulePage
          navItem={currentNav}
          onNavigate={handleAppNavigate}
        />
      )}
    </AppLayout>
  )
}

export default App
