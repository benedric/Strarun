import type { DistanceUnit, PaceValidationErrors } from './pace'

export type StrategyType = 'even' | 'negative' | 'positive'

export interface StrategyMetadata {
  id: StrategyType
  label: string
  shortLabel: string
  description: string
}

export interface StrategyConfigValidationErrors extends PaceValidationErrors {
  variation?: string
  transition?: string
}

export interface StrategySplitRow {
  splitNumber: number
  label: string
  segmentDistance: number
  segmentDistanceKm: number
  cumulativeDistance: number
  midpointDistance: number
  paceSecondsPerKm: number
  paceSecondsPerUnit: number
  splitTimeSeconds: number
  cumulativeTimeSeconds: number
  isPartial: boolean
  isFinal: boolean
}

export interface StrategySimulationResult {
  strategy: StrategyType
  label: string
  description: string
  distanceKm: number
  distanceInUnit: number
  distanceLabel: string
  unit: DistanceUnit
  targetTotalSeconds: number
  averagePaceSecondsPerKm: number
  averagePaceSecondsPerUnit: number
  firstSegmentPaceSecondsPerUnit: number
  finalSegmentPaceSecondsPerUnit: number
  variationSecondsPerKm: number
  transitionPercent: number
  normalizationFactor: number
  totalSplits: number
  estimatedFinishSeconds: number
  splits: StrategySplitRow[]
}

export interface RaceStrategyComparisonResult {
  distanceKm: number
  distanceInUnit: number
  distanceLabel: string
  unit: DistanceUnit
  targetTotalSeconds: number
  variationSecondsPerKm: number
  transitionPercent: number
  strategies: Record<StrategyType, StrategySimulationResult>
}
