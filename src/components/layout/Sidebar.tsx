import { PRIMARY_NAV_ITEMS, SETTINGS_NAV_ITEM } from '../../constants/navigation'
import type { NavRouteId } from '../../types/navigation'
import { BrandLogo } from './BrandLogo'

export interface SidebarProps {
  activeRoute: NavRouteId
  onNavigate: (route: NavRouteId) => void
}

export function Sidebar({ activeRoute, onNavigate }: SidebarProps) {
  const SettingsIcon = SETTINGS_NAV_ITEM.icon
  const isSettingsActive = activeRoute === SETTINGS_NAV_ITEM.id

  return (
    <aside
      aria-label="Sidebar"
      className="hidden lg:flex w-64 shrink-0 bg-surface border-r border-border min-h-screen flex-col justify-between p-6 sticky top-0 self-start"
    >
      <div className="flex flex-col gap-8">
        <div className="px-2">
          <BrandLogo href="/dashboard" onSelect={() => onNavigate('dashboard')} />
        </div>

        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = activeRoute === item.id

            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate(item.id)
                }}
                className={[
                  'flex items-center gap-2.5 min-h-11 px-4 py-2 rounded-md text-label-lg border transition-colors duration-120 ease-state-change',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                  isActive
                    ? 'bg-primary/15 text-primary border-primary/30'
                    : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-surface-secondary',
                ].join(' ')}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </a>
            )
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-4 pt-6 border-t border-border">
        <a
          href={SETTINGS_NAV_ITEM.path}
          aria-current={isSettingsActive ? 'page' : undefined}
          onClick={(event) => {
            event.preventDefault()
            onNavigate(SETTINGS_NAV_ITEM.id)
          }}
          className={[
            'flex items-center gap-2.5 min-h-11 px-4 py-2 rounded-md text-label-lg border transition-colors duration-120 ease-state-change',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
            isSettingsActive
              ? 'bg-primary/15 text-primary border-primary/30'
              : 'text-text-secondary border-transparent hover:text-text-primary hover:bg-surface-secondary',
          ].join(' ')}
        >
          <SettingsIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{SETTINGS_NAV_ITEM.label}</span>
        </a>

        <button
          type="button"
          onClick={() => onNavigate('settings')}
          className="flex items-center gap-2.5 px-2.5 py-2.5 rounded-md bg-surface-secondary border border-border text-left transition-colors duration-120 ease-state-change hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          aria-label="Open runner profile settings"
        >
          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center text-label-md shrink-0"
          >
            RP
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-label-lg text-text-primary truncate">
              Runner Profile
            </span>
            <span className="block text-caption text-text-secondary truncate">
              Setup in Settings
            </span>
          </span>
        </button>
      </div>
    </aside>
  )
}
