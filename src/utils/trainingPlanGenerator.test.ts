import { beforeEach, describe, expect, it } from 'vitest'
import {
  DEFAULT_PLAN_FORM_VALUES,
  generateTrainingPlan,
  validateTrainingPlanForm,
} from './trainingPlanGenerator'
import {
  clearStoredTrainingPlan,
  loadStoredTrainingPlan,
  parseStoredTrainingPlan,
  saveStoredTrainingPlan,
  TRAINING_PLAN_STORAGE_KEY,
} from './trainingPlannerStorage'

describe('trainingPlanGenerator & trainingPlannerStorage', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('builds progressive volume, periodic recovery weeks, and taper for 12-week 10K plan', () => {
    const validation = validateTrainingPlanForm({
      ...DEFAULT_PLAN_FORM_VALUES,
      racePreset: '10k',
      targetFinishHours: '0',
      targetFinishMinutes: '52',
      targetFinishSeconds: '00',
      durationPreset: '12',
    })
    expect(validation.isValid).toBe(true)
    const plan = generateTrainingPlan(validation.config!)

    expect(plan.weeks).toHaveLength(12)
    expect(plan.weeks[3].isRecoveryWeek).toBe(true)
    expect(plan.weeks[3].plannedDistanceKm).toBeLessThan(plan.weeks[2].plannedDistanceKm)
    expect(plan.weeks[11].phase).toBe('taper')
    expect(plan.weeks[11].plannedDistanceKm).toBeLessThan(plan.weeks[9].plannedDistanceKm)
  })

  it('avoids back-to-back hard workouts in a 16-week Marathon 5-day schedule', () => {
    const validation = validateTrainingPlanForm({
      ...DEFAULT_PLAN_FORM_VALUES,
      currentWeeklyMileageKm: '40',
      currentFrequency: '5',
      racePreset: 'marathon',
      targetFinishHours: '3',
      targetFinishMinutes: '55',
      targetFinishSeconds: '00',
      durationPreset: '16',
      trainingDaysPerWeek: 5,
      availableDays: ['tuesday', 'wednesday', 'thursday', 'saturday', 'sunday'],
      preferredLongRunDay: 'sunday',
    })
    expect(validation.isValid).toBe(true)
    const plan = generateTrainingPlan(validation.config!)
    const hardTypes = new Set(['tempo', 'interval', 'race-pace'])

    for (const week of plan.weeks) {
      for (let i = 1; i < week.workouts.length; i++) {
        const backToBackHard =
          hardTypes.has(week.workouts[i - 1].type) &&
          hardTypes.has(week.workouts[i].type)
        expect(backToBackHard).toBe(false)
      }
    }
  })

  it('shows advisory realism note without mutating user target finish time', () => {
    const validation = validateTrainingPlanForm({
      ...DEFAULT_PLAN_FORM_VALUES,
      easyPaceMinutes: '7',
      easyPaceSeconds: '00',
      racePreset: 'half-marathon',
      targetFinishHours: '1',
      targetFinishMinutes: '50',
      targetFinishSeconds: '00',
    })
    expect(validation.isValid).toBe(true)
    const plan = generateTrainingPlan(validation.config!)
    expect(plan.realismNote).toBeTruthy()
    expect(plan.config.targetFinishTotalSeconds).toBe(1 * 3600 + 50 * 60)
  })

  it('persists plan, completion status, and actual workout logs in localStorage safely', () => {
    const validation = validateTrainingPlanForm(DEFAULT_PLAN_FORM_VALUES)
    const plan = generateTrainingPlan(validation.config!)
    plan.weeks[0].workouts[1].status = 'completed'
    plan.weeks[0].workouts[1].actual = {
      actualDistanceKm: '6.0',
      actualDuration: '39:00',
      actualPace: '6:30 /km',
      notes: 'Smooth effort',
    }

    expect(saveStoredTrainingPlan(plan)).toBe(true)
    const restored = loadStoredTrainingPlan()
    expect(restored).not.toBeNull()
    expect(restored!.weeks[0].workouts[1].status).toBe('completed')
    expect(restored!.weeks[0].workouts[1].actual?.notes).toBe('Smooth effort')

    // Clearing planner storage does not wipe unrelated keys
    window.localStorage.setItem('unrelated.key', 'keep-me')
    clearStoredTrainingPlan()
    expect(window.localStorage.getItem(TRAINING_PLAN_STORAGE_KEY)).toBeNull()
    expect(window.localStorage.getItem('unrelated.key')).toBe('keep-me')

    // Corrupt payloads return null safely
    expect(parseStoredTrainingPlan(null)).toBeNull()
    expect(parseStoredTrainingPlan('{corrupt')).toBeNull()
    expect(parseStoredTrainingPlan('{"id":"x","weeks":[]}')).toBeNull()
  })
})
