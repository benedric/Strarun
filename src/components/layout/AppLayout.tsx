import type { ReactNode } from 'react'
import { getNavItemById } from '../../constants/navigation'
import type { NavRouteId } from '../../types/navigation'
import { Header } from './Header'
import { MobileNavigation } from './MobileNavigation'
import { Sidebar } from './Sidebar'

export interface AppLayoutProps {
  activeRoute: NavRouteId
  onNavigate: (route: NavRouteId) => void
  children: ReactNode
}

export function AppLayout({
  activeRoute,
  onNavigate,
  children,
}: AppLayoutProps) {
  const currentNav = getNavItemById(activeRoute)

  return (
    <div className="min-h-screen flex bg-background text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-on-primary focus:text-label-lg"
      >
        Skip to main content
      </a>

      <Sidebar activeRoute={activeRoute} onNavigate={onNavigate} />

      <div className="flex-1 min-w-0 flex flex-col">
        <Header
          title={currentNav.pageTitle}
          activeRoute={activeRoute}
          onNavigate={onNavigate}
        />

        <main
          id="main-content"
          className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 pb-24 lg:pb-8 flex flex-col gap-6 lg:gap-8"
        >
          {children}
        </main>
      </div>

      <MobileNavigation activeRoute={activeRoute} onNavigate={onNavigate} />
    </div>
  )
}
