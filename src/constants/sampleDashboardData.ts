import type { NavRouteId } from '../types/navigation'

/**
 * Illustrative sample data used strictly for Phase 3 UI layout demonstration.
 * Not connected to GPS, Strava, Garmin, or any live user account.
 */

export interface SampleGoalPreset {
  id: string
  badge: string
  raceDistance: string
  targetFinishTime: string
  requiredAveragePace: string
}

export interface SampleQuickAccessItem {
  route: NavRouteId
  title: string
  description: string
  ctaLabel: string
}

export interface SampleWeeklyStat {
  id: 'distance' | 'sessions' | 'completed' | 'goal'
  label: string
  value: string
  unit?: string
  note: string
  noteTone?: 'default' | 'success'
  progressPercent?: number
}

export interface SampleActivityItem {
  id: string
  day: string
  sessionType: string
  title: string
  distance: string
  pace: string
  status: 'Completed' | 'Scheduled'
}

export interface SampleInsightItem {
  id: string
  tone: 'primary' | 'warning' | 'success'
  text: string
}

export const SAMPLE_GOAL_PRESETS: readonly SampleGoalPreset[] = [
  {
    id: 'half-marathon',
    badge: 'SUB-2 TARGET',
    raceDistance: 'Half Marathon (21.1 KM)',
    targetFinishTime: '01:58:00',
    requiredAveragePace: '~5:36',
  },
  {
    id: 'ten-k',
    badge: 'SUB-55 TARGET',
    raceDistance: '10K Road Race (10.0 KM)',
    targetFinishTime: '00:54:00',
    requiredAveragePace: '~5:24',
  },
  {
    id: 'marathon',
    badge: 'SUB-4 TARGET',
    raceDistance: 'Marathon (42.2 KM)',
    targetFinishTime: '03:58:00',
    requiredAveragePace: '~5:38',
  },
] as const

export const SAMPLE_QUICK_ACCESS: readonly SampleQuickAccessItem[] = [
  {
    route: 'pace-predictor',
    title: 'Race Pace Predictor',
    description: 'Calculate your required pace and kilometer splits.',
    ctaLabel: 'Open predictor',
  },
  {
    route: 'race-strategy',
    title: 'Race Strategy Simulator',
    description: 'Compare Even Split and Negative Split strategies.',
    ctaLabel: 'Simulate race',
  },
  {
    route: 'training-zones',
    title: 'Training Zones',
    description: 'Generate personalized training pace ranges.',
    ctaLabel: 'View zones',
  },
  {
    route: 'training-planner',
    title: 'Training Planner',
    description: 'Structure weekly runs, intervals, and recovery days.',
    ctaLabel: 'Open planner',
  },
  {
    route: 'running-guide',
    title: 'Running Guide',
    description: 'Learn practical techniques and race preparation.',
    ctaLabel: 'Read guide',
  },
  {
    route: 'settings',
    title: 'Runner Settings',
    description: 'Configure units, heart rate benchmarks, and profile.',
    ctaLabel: 'Open settings',
  },
] as const

export const SAMPLE_WEEKLY_STATS: readonly SampleWeeklyStat[] = [
  {
    id: 'distance',
    label: 'Weekly Distance',
    value: '34.2',
    unit: 'km',
    note: '+4.8 km vs last week (sample)',
    noteTone: 'success',
  },
  {
    id: 'sessions',
    label: 'Total Running Sessions',
    value: '4',
    unit: 'sessions',
    note: 'Mon · Wed · Thu · Sun',
  },
  {
    id: 'completed',
    label: 'Completed Workouts',
    value: '3',
    unit: 'of 4',
    note: '1 session remaining',
  },
  {
    id: 'goal',
    label: 'Weekly Training Goal',
    value: '76%',
    note: '34.2 / 45.0 km',
    progressPercent: 76,
  },
] as const

export const SAMPLE_UPCOMING_SESSION = {
  eyebrow: 'Next Scheduled Session',
  title: 'Threshold Tempo Run',
  status: 'Scheduled',
  day: 'Thu, Dec 12',
  distance: '8.0 km',
  pace: '5:15 min/km',
  structure: '2 km warm-up · 4 km tempo · 2 km cool-down',
} as const

export const SAMPLE_RECENT_ACTIVITIES: readonly SampleActivityItem[] = [
  {
    id: 'act-1',
    day: 'Wed, Dec 11',
    sessionType: 'Intervals',
    title: '6x800m VO2 Repeats',
    distance: '10.0 km',
    pace: '4:52 /km',
    status: 'Completed',
  },
  {
    id: 'act-2',
    day: 'Mon, Dec 9',
    sessionType: 'Easy Run',
    title: 'Aerobic Base Run',
    distance: '8.2 km',
    pace: '6:12 /km',
    status: 'Completed',
  },
  {
    id: 'act-3',
    day: 'Sun, Dec 8',
    sessionType: 'Long Run',
    title: 'Progressive Long Run',
    distance: '16.0 km',
    pace: '5:55 /km',
    status: 'Completed',
  },
] as const

export const SAMPLE_RUNNING_INSIGHTS: readonly SampleInsightItem[] = [
  {
    id: 'ins-1',
    tone: 'primary',
    text: 'Maintain a controlled pace during the first kilometers.',
  },
  {
    id: 'ins-2',
    tone: 'warning',
    text: 'Avoid starting tempo sessions too fast.',
  },
  {
    id: 'ins-3',
    tone: 'success',
    text: 'Prioritize recovery after demanding workouts.',
  },
] as const
