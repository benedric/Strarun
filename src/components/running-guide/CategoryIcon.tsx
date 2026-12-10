import {
  Droplets,
  Flag,
  Footprints,
  Gauge,
  Route,
  ShieldAlert,
  Zap,
} from 'lucide-react'
import type { ArticleCategoryId } from '../../types/runningGuide'

export interface CategoryIconProps {
  category: ArticleCategoryId
  className?: string
}

export function CategoryIcon({
  category,
  className = 'w-4 h-4 shrink-0',
}: CategoryIconProps) {
  switch (category) {
    case 'race-strategy':
      return <Route className={className} aria-hidden="true" />
    case 'tempo-training':
      return <Gauge className={className} aria-hidden="true" />
    case 'hydration-nutrition':
      return <Droplets className={className} aria-hidden="true" />
    case 'energy-gels':
      return <Zap className={className} aria-hidden="true" />
    case 'running-technique':
      return <Footprints className={className} aria-hidden="true" />
    case 'injury-prevention':
      return <ShieldAlert className={className} aria-hidden="true" />
    case 'race-preparation':
      return <Flag className={className} aria-hidden="true" />
  }
}
