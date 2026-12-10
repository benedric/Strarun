export type DistanceUnit = 'km' | 'mi'

export type DistancePresetId =
  | '5k'
  | '10k'
  | 'half-marathon'
  | 'marathon'
  | 'custom'

export interface DistancePreset {
  id: DistancePresetId
  label: string
  shortLabel: string
  distanceKm: number | null
}

export interface TargetTimeFields {
  hours: string
  minutes: string
  seconds: string
}

export interface PaceValidationErrors {
  distance?: string
  hours?: string
  minutes?: string
  seconds?: string
  time?: string
}

export interface SplitRow {
  splitNumber: number
  label: string
  segmentDistance: number
  segmentDistanceKm: number
  cumulativeDistance: number
  paceSecondsPerUnit: number
  splitTimeSeconds: number
  cumulativeTimeSeconds: number
  isPartial: boolean
  isFinal: boolean
}

export interface PaceCalculationResult {
  distanceKm: number
  distanceInUnit: number
  distanceLabel: string
  unit: DistanceUnit
  totalSeconds: number
  averagePaceSecondsPerKm: number
  averagePaceSecondsPerUnit: number
  averageSpeedKmh: number
  averageSpeedUnitPerHour: number
  totalSplits: number
  estimatedFinishSeconds: number
  splits: SplitRow[]
}
