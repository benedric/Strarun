import type { LucideIcon } from 'lucide-react'

export type NavRouteId =
  | 'dashboard'
  | 'pace-predictor'
  | 'race-strategy'
  | 'training-zones'
  | 'training-planner'
  | 'running-guide'
  | 'settings'

export type AppRouteId = 'landing' | 'not-found' | NavRouteId

export interface NavItem {
  id: NavRouteId
  path: string
  label: string
  mobileLabel: string
  pageTitle: string
  description: string
  icon: LucideIcon
}
