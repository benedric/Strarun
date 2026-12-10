import { Plus, Settings } from 'lucide-react'
import type { NavRouteId } from '../../types/navigation'
import { Button } from '../common/Button'
import { BrandLogo } from './BrandLogo'

export interface HeaderProps {
  title: string
  activeRoute: NavRouteId
  onNavigate: (route: NavRouteId) => void
}

export function Header({ title, activeRoute, onNavigate }: HeaderProps) {
  const isSettingsActive = activeRoute === 'settings'

  return (
    <header className="h-14 lg:h-16 px-4 sm:px-6 lg:px-8 border-b border-border bg-background/95 backdrop-blur-sm flex items-center justify-between gap-3 sticky top-0 z-20">
      <div className="flex items-center gap-3 min-w-0">
        <div className="lg:hidden shrink-0">
          <BrandLogo
            compact
            href="/dashboard"
            onSelect={() => onNavigate('dashboard')}
          />
        </div>
        <h1 className="text-title-md sm:text-title-lg text-text-primary truncate">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 shrink-0">
        <div className="hidden sm:block">
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => onNavigate('training-planner')}
          >
            Plan workout
          </Button>
        </div>

        <div className="sm:pl-4 sm:border-l sm:border-border">
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            aria-label="Open runner profile and settings"
            aria-current={isSettingsActive ? 'page' : undefined}
            className={[
              'inline-flex items-center gap-2.5 min-h-11 px-2.5 sm:px-3 py-1.5 rounded-md border transition-colors duration-120 ease-state-change',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
              isSettingsActive
                ? 'bg-primary/15 border-primary/30 text-primary'
                : 'bg-surface border-border text-text-primary hover:bg-surface-secondary hover:border-primary/40',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className="w-7 h-7 rounded-full bg-surface-secondary border border-border text-text-primary flex items-center justify-center text-label-md shrink-0"
            >
              RP
            </span>
            <span className="hidden sm:inline text-body-md">Runner Profile</span>
            <Settings
              className="w-4 h-4 text-text-secondary sm:hidden"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </header>
  )
}
