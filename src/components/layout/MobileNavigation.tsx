import { PRIMARY_NAV_ITEMS } from '../../constants/navigation'
import type { NavRouteId } from '../../types/navigation'

export interface MobileNavigationProps {
  activeRoute: NavRouteId
  onNavigate: (route: NavRouteId) => void
}

export function MobileNavigation({
  activeRoute,
  onNavigate,
}: MobileNavigationProps) {
  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface/95 backdrop-blur-sm border-t border-border px-1.5 py-1.5"
    >
      <ul className="grid grid-cols-6 gap-1 max-w-2xl mx-auto">
        {PRIMARY_NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeRoute === item.id

          return (
            <li key={item.id} className="min-w-0">
              <a
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate(item.id)
                }}
                className={[
                  'flex flex-col items-center justify-center gap-1 min-h-12 px-1 py-1.5 rounded-md text-[11px] leading-none font-medium transition-colors duration-120 ease-state-change',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                  isActive
                    ? 'bg-primary/15 text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-secondary',
                ].join(' ')}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate max-w-full">{item.mobileLabel}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
