import type { DistanceUnit } from './pace'

export type TrainingZoneId =
  | 'recovery'
  | 'easy'
  | 'aerobic'
  | 'tempo'
  | 'interval'

export interface PaceRangeSeconds {
  minSecondsPerKm: number
  maxSecondsPerKm: number
  minSecondsPerUnit: number
  maxSecondsPerUnit: number
}

export interface WorkoutBlock {
  phase: string
  detail: string
}

export interface TrainingZoneItem {
  id: TrainingZoneId
  zoneLabel: string
  name: string
  badgeVariant: 'neutral' | 'primary' | 'success' | 'warning' | 'danger'
  accentClass: string
  paceRange: PaceRangeSeconds | null
  isManual: boolean
  purposes: readonly string[]
  effortDescription: string
  exampleSession: string
  workoutBlocks: readonly WorkoutBlock[]
}

export interface TrainingZonesResult {
  distanceKm: number
  distanceLabel: string
  totalRaceTimeSeconds: number
  unit: DistanceUnit
  racePaceSecondsPerKm: number
  racePaceSecondsPerUnit: number
  manualIntervalSecondsPerKm: number | null
  manualIntervalSecondsPerUnit: number | null
  zones: readonly TrainingZoneItem[]
}

export interface IntervalPaceFields {
  minutes: string
  seconds: string
}

export interface IntervalValidationResult {
  isValid: boolean
  isEmpty: boolean
  error?: string
  secondsPerUnit: number | null
}
