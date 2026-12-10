import { ArrowLeft } from 'lucide-react'
import { Badge } from '../components/common/Badge'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import type { NavItem, NavRouteId } from '../types/navigation'

export interface UpcomingModulePageProps {
  navItem: NavItem
  onNavigate: (route: NavRouteId) => void
}

export function UpcomingModulePage({
  navItem,
  onNavigate,
}: UpcomingModulePageProps) {
  const Icon = navItem.icon

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title={navItem.pageTitle}
        description={navItem.description}
        actions={
          <Badge variant="warning" role="status">
            Scheduled for Next Phase
          </Badge>
        }
      />

      <Card className="flex flex-col gap-5 max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-md bg-surface-secondary border border-border flex items-center justify-center text-primary shrink-0">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-0.5">
            <h3 className="text-title-md text-text-primary">
              {navItem.label} Placeholder
            </h3>
            <p className="text-caption text-text-secondary">
              Layout shell and navigation route are active; feature logic is intentionally deferred.
            </p>
          </div>
        </div>

        <p className="text-body-md text-text-secondary">
          This route confirms that sidebar navigation, top header titles, and mobile bottom navigation synchronize cleanly across all STRARUN views.
        </p>

        <div>
          <Button
            variant="secondary"
            size="md"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => onNavigate('dashboard')}
          >
            Return to Dashboard
          </Button>
        </div>
      </Card>
    </div>
  )
}
