import type { GeneratedTrainingPlan } from '../types/trainingPlanner'

export const TRAINING_PLAN_STORAGE_KEY = 'strarun.trainingPlanner.v1'

export function parseStoredTrainingPlan(
  raw: string | null,
): GeneratedTrainingPlan | null {
  if (!raw || raw.trim() === '') {
    return null
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') {
      return null
    }

    const candidate = parsed as Partial<GeneratedTrainingPlan>
    if (
      typeof candidate.id !== 'string' ||
      !candidate.config ||
      typeof candidate.config !== 'object' ||
      !Array.isArray(candidate.weeks) ||
      candidate.weeks.length === 0 ||
      typeof candidate.targetRacePaceSecondsPerKm !== 'number' ||
      !Number.isFinite(candidate.targetRacePaceSecondsPerKm)
    ) {
      return null
    }

    const safeCurrentWeek =
      typeof candidate.currentWeekNumber === 'number' &&
      candidate.currentWeekNumber >= 1 &&
      candidate.currentWeekNumber <= candidate.weeks.length
        ? candidate.currentWeekNumber
        : 1

    return {
      ...(candidate as GeneratedTrainingPlan),
      currentWeekNumber: safeCurrentWeek,
    }
  } catch {
    return null
  }
}

export function loadStoredTrainingPlan(): GeneratedTrainingPlan | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null
    }
    const raw = window.localStorage.getItem(TRAINING_PLAN_STORAGE_KEY)
    return parseStoredTrainingPlan(raw)
  } catch {
    return null
  }
}

export function saveStoredTrainingPlan(plan: GeneratedTrainingPlan): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false
    }
    window.localStorage.setItem(
      TRAINING_PLAN_STORAGE_KEY,
      JSON.stringify(plan),
    )
    return true
  } catch {
    return false
  }
}

export function clearStoredTrainingPlan(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false
    }
    window.localStorage.removeItem(TRAINING_PLAN_STORAGE_KEY)
    return true
  } catch {
    return false
  }
}
