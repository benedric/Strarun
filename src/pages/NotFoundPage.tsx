import { ArrowLeft, Compass } from 'lucide-react'
import { Badge } from '../components/common/Badge'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { BrandLogo } from '../components/layout/BrandLogo'
import type { AppRouteId } from '../types/navigation'

export interface NotFoundPageProps {
  requestedPath: string
  onNavigate: (route: AppRouteId) => void
}

export function NotFoundPage({ requestedPath, onNavigate }: NotFoundPageProps) {
  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      <header className="border-b border-border bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <BrandLogo onSelect={() => onNavigate('landing')} />
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onNavigate('dashboard')}
          >
            Open Dashboard
          </Button>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <Card className="w-full max-w-lg flex flex-col gap-5">
          <div className="flex items-center justify-between gap-2">
            <span className="w-11 h-11 rounded-md bg-surface-secondary border border-border text-primary flex items-center justify-center">
              <Compass className="w-5 h-5" aria-hidden="true" />
            </span>
            <Badge variant="warning">404 Not Found</Badge>
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="text-headline-md text-text-primary tracking-tight">
              Route Not Found
            </h1>
            <p className="text-body-md text-text-secondary">
              The path{' '}
              <code className="px-1.5 py-0.5 rounded-sm bg-surface-secondary border border-border text-text-primary font-mono text-caption">
                {requestedPath}
              </code>{' '}
              does not match any STRARUN page. Use the links below to return to
              the application.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <Button
              variant="primary"
              size="md"
              onClick={() => onNavigate('dashboard')}
            >
              Open Dashboard
            </Button>
            <Button
              variant="secondary"
              size="md"
              leftIcon={<ArrowLeft className="w-4 h-4" />}
              onClick={() => onNavigate('landing')}
            >
              Back to Home
            </Button>
          </div>
        </Card>
      </main>
    </div>
  )
}
