import type { DistancePresetId, PaceValidationErrors } from './pace'

export type DayOfWeek =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday'

export type TrainingPhaseId = 'base' | 'development' | 'peak' | 'taper'

export type WorkoutType =
  | 'rest'
  | 'recovery'
  | 'easy'
  | 'long'
  | 'tempo'
  | 'interval'
  | 'race-pace'
  | 'cross-training'
  | 'strength'

export type WorkoutIntensity =
  | 'rest'
  | 'low'
  | 'moderate'
  | 'moderately-hard'
  | 'hard'

export type WorkoutStatus = 'planned' | 'completed' | 'skipped'

export type DurationPresetId = '4' | '6' | '8' | '12' | '16' | '20' | 'custom'

export interface ActualWorkoutRecord {
  actualDistanceKm: string
  actualDuration: string
  actualPace: string
  notes: string
}

export interface PlannedWorkout {
  id: string
  dayOfWeek: DayOfWeek
  title: string
  type: WorkoutType
  distanceKm: number | null
  durationMinutes: number | null
  targetPaceLabel: string
  description: string
  purpose: string
  intensity: WorkoutIntensity
  status: WorkoutStatus
  actual?: ActualWorkoutRecord
}

export interface TrainingWeek {
  weekNumber: number
  phase: TrainingPhaseId
  phaseLabel: string
  isRecoveryWeek: boolean
  plannedDistanceKm: number
  trainingSessionCount: number
  restDayCount: number
  workouts: PlannedWorkout[]
}

export interface TrainingPlanConfig {
  easyPaceMinutes: string
  easyPaceSeconds: string
  easyPaceSecondsPerKm: number
  currentWeeklyMileageKm: number
  currentFrequency: number
  racePreset: DistancePresetId
  customDistanceKm: string
  distanceKm: number
  distanceLabel: string
  targetFinishHours: string
  targetFinishMinutes: string
  targetFinishSeconds: string
  targetFinishTotalSeconds: number
  durationPreset: DurationPresetId
  customDurationWeeks: string
  durationWeeks: number
  trainingDaysPerWeek: number
  availableDays: DayOfWeek[]
  preferredLongRunDay: DayOfWeek
  customIntervalPaceLabel: string
}

export interface GeneratedTrainingPlan {
  id: string
  createdAt: string
  config: TrainingPlanConfig
  targetRacePaceSecondsPerKm: number
  realismNote: string | null
  shortProgramNote: string | null
  weeks: TrainingWeek[]
  currentWeekNumber: number
}

export interface TrainingPlanFormValues {
  easyPaceMinutes: string
  easyPaceSeconds: string
  currentWeeklyMileageKm: string
  currentFrequency: string
  racePreset: DistancePresetId
  customDistanceKm: string
  targetFinishHours: string
  targetFinishMinutes: string
  targetFinishSeconds: string
  durationPreset: DurationPresetId
  customDurationWeeks: string
  trainingDaysPerWeek: number
  availableDays: DayOfWeek[]
  preferredLongRunDay: DayOfWeek
  customIntervalPaceLabel: string
}

export interface TrainingPlanFormErrors extends PaceValidationErrors {
  easyPace?: string
  weeklyMileage?: string
  currentFrequency?: string
  duration?: string
  trainingDays?: string
  availableDays?: string
  longRunDay?: string
}
