import {
  BookOpen,
  CalendarDays,
  Gauge,
  HeartPulse,
  LayoutDashboard,
  Route,
  Settings,
} from 'lucide-react'
import type { AppRouteId, NavItem, NavRouteId } from '../types/navigation'

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'dashboard',
    path: '/dashboard',
    label: 'Dashboard',
    mobileLabel: 'Home',
    pageTitle: 'Dashboard',
    description: 'Overview of your running strategy and upcoming sessions.',
    icon: LayoutDashboard,
  },
  {
    id: 'pace-predictor',
    path: '/pace-predictor',
    label: 'Pace Predictor',
    mobileLabel: 'Pace',
    pageTitle: 'Race Pace Predictor',
    description: 'Calculate required race pace and kilometer splits.',
    icon: Gauge,
  },
  {
    id: 'race-strategy',
    path: '/race-strategy',
    label: 'Race Strategy',
    mobileLabel: 'Strategy',
    pageTitle: 'Race Strategy Simulator',
    description: 'Compare Even Split and Negative Split strategies.',
    icon: Route,
  },
  {
    id: 'training-zones',
    path: '/training-zones',
    label: 'Training Zones',
    mobileLabel: 'Zones',
    pageTitle: 'Training Zones',
    description: 'Generate personalized training pace ranges.',
    icon: HeartPulse,
  },
  {
    id: 'training-planner',
    path: '/training-planner',
    label: 'Training Planner',
    mobileLabel: 'Planner',
    pageTitle: 'Training Planner',
    description: 'Organize weekly running sessions and recovery days.',
    icon: CalendarDays,
  },
  {
    id: 'running-guide',
    path: '/running-guide',
    label: 'Running Guide',
    mobileLabel: 'Guide',
    pageTitle: 'Running Guide',
    description: 'Learn practical techniques and race preparation.',
    icon: BookOpen,
  },
] as const

export const SETTINGS_NAV_ITEM: NavItem = {
  id: 'settings',
  path: '/settings',
  label: 'Settings',
  mobileLabel: 'Settings',
  pageTitle: 'Settings',
  description: 'Configure runner preferences, units, and baseline profile.',
  icon: Settings,
}

export const ALL_NAV_ITEMS: readonly NavItem[] = [
  ...PRIMARY_NAV_ITEMS,
  SETTINGS_NAV_ITEM,
]

export function getNavItemById(id: NavRouteId): NavItem {
  return ALL_NAV_ITEMS.find((item) => item.id === id) ?? PRIMARY_NAV_ITEMS[0]
}

export function getPathFromRoute(route: AppRouteId): string {
  if (route === 'landing') {
    return '/'
  }
  if (route === 'not-found') {
    return window.location.pathname
  }
  return getNavItemById(route).path
}

export function getRouteFromPath(pathname: string): AppRouteId {
  const normalized = pathname.replace(/\/+$/, '') || '/'
  if (normalized === '/') {
    return 'landing'
  }
  const matched = ALL_NAV_ITEMS.find((item) => item.path === normalized)
  return matched ? matched.id : 'not-found'
}
