import type {
  DayOfWeek,
  DurationPresetId,
  GeneratedTrainingPlan,
  PlannedWorkout,
  TrainingPhaseId,
  TrainingPlanConfig,
  TrainingPlanFormErrors,
  TrainingPlanFormValues,
  TrainingWeek,
  WorkoutIntensity,
  WorkoutType,
} from '../types/trainingPlanner'
import { validatePaceInputs } from './paceCalculator'
import { formatPace } from './timeFormatter'

export const DAYS_OF_WEEK: readonly { id: DayOfWeek; label: string; short: string }[] = [
  { id: 'monday', label: 'Monday', short: 'Mon' },
  { id: 'tuesday', label: 'Tuesday', short: 'Tue' },
  { id: 'wednesday', label: 'Wednesday', short: 'Wed' },
  { id: 'thursday', label: 'Thursday', short: 'Thu' },
  { id: 'friday', label: 'Friday', short: 'Fri' },
  { id: 'saturday', label: 'Saturday', short: 'Sat' },
  { id: 'sunday', label: 'Sunday', short: 'Sun' },
] as const

export const DURATION_PRESETS: readonly { id: DurationPresetId; label: string; weeks: number | null }[] = [
  { id: '4', label: '4 Weeks', weeks: 4 },
  { id: '6', label: '6 Weeks', weeks: 6 },
  { id: '8', label: '8 Weeks', weeks: 8 },
  { id: '12', label: '12 Weeks', weeks: 12 },
  { id: '16', label: '16 Weeks', weeks: 16 },
  { id: '20', label: '20 Weeks', weeks: 20 },
  { id: 'custom', label: 'Custom Duration', weeks: null },
] as const

export const PHASE_LABELS: Record<TrainingPhaseId, string> = {
  base: 'Base Building',
  development: 'Development',
  peak: 'Peak',
  taper: 'Taper',
}

export const WORKOUT_TYPE_LABELS: Record<WorkoutType, string> = {
  rest: 'Rest Day',
  recovery: 'Recovery Run',
  easy: 'Easy Run',
  long: 'Long Run',
  tempo: 'Tempo Run',
  interval: 'Interval Training',
  'race-pace': 'Race Pace Practice',
  'cross-training': 'Cross Training',
  strength: 'Strength Training',
}

export const DEFAULT_PLAN_FORM_VALUES: TrainingPlanFormValues = {
  easyPaceMinutes: '6',
  easyPaceSeconds: '30',
  currentWeeklyMileageKm: '25',
  currentFrequency: '4',
  racePreset: 'half-marathon',
  customDistanceKm: '',
  targetFinishHours: '1',
  targetFinishMinutes: '58',
  targetFinishSeconds: '00',
  durationPreset: '12',
  customDurationWeeks: '',
  trainingDaysPerWeek: 4,
  availableDays: ['tuesday', 'thursday', 'saturday', 'sunday'],
  preferredLongRunDay: 'sunday',
  customIntervalPaceLabel: '',
}

export interface PlanValidationResult {
  isValid: boolean
  errors: TrainingPlanFormErrors
  config: TrainingPlanConfig | null
}

function roundHalfKm(km: number): number {
  return Math.max(2, Math.round(km * 2) / 2)
}

export function validateTrainingPlanForm(
  values: TrainingPlanFormValues,
): PlanValidationResult {
  const errors: TrainingPlanFormErrors = {}

  // 1. Easy Run Pace (MM:SS /km)
  const easyMinRaw = values.easyPaceMinutes.trim()
  const easySecRaw = values.easyPaceSeconds.trim()
  let easyPaceSecondsPerKm: number | null = null

  if (easyMinRaw === '' && easySecRaw === '') {
    errors.easyPace = 'Enter your current easy run pace (minutes and seconds per km).'
  } else if (
    (easyMinRaw !== '' && !/^\d+$/.test(easyMinRaw)) ||
    (easySecRaw !== '' && !/^\d+$/.test(easySecRaw))
  ) {
    errors.easyPace = 'Easy run pace must contain valid whole numbers.'
  } else {
    const mins = easyMinRaw === '' ? 0 : Number(easyMinRaw)
    const secs = easySecRaw === '' ? 0 : Number(easySecRaw)
    if (secs < 0 || secs > 59) {
      errors.easyPace = 'Easy pace seconds must be between 0 and 59.'
    } else {
      const total = mins * 60 + secs
      if (total < 150 || total > 1200) {
        errors.easyPace = 'Enter a realistic easy run pace between 02:30/km and 20:00/km.'
      } else {
        easyPaceSecondsPerKm = total
      }
    }
  }

  // 2. Current Weekly Mileage
  const mileageRaw = values.currentWeeklyMileageKm.trim()
  let currentWeeklyMileageKm: number | null = null
  if (mileageRaw === '') {
    errors.weeklyMileage = 'Enter your current weekly mileage in km.'
  } else {
    const parsed = Number(mileageRaw)
    if (!Number.isFinite(parsed) || parsed <= 0) {
      errors.weeklyMileage = 'Weekly mileage must be greater than zero.'
    } else if (parsed > 250) {
      errors.weeklyMileage = 'Weekly mileage must be 250 km or less.'
    } else {
      currentWeeklyMileageKm = parsed
    }
  }

  // 3. Current Running Frequency
  const freqRaw = values.currentFrequency.trim()
  let currentFrequency: number | null = null
  if (freqRaw === '' || !/^\d+$/.test(freqRaw)) {
    errors.currentFrequency = 'Enter your current running days per week (1 to 7).'
  } else {
    const parsed = Number(freqRaw)
    if (parsed < 1 || parsed > 7) {
      errors.currentFrequency = 'Running frequency must be between 1 and 7 days.'
    } else {
      currentFrequency = parsed
    }
  }

  // 4. Race Target (reuses Phase 4 pace validation)
  const raceValidation = validatePaceInputs(
    values.racePreset,
    values.customDistanceKm,
    {
      hours: values.targetFinishHours,
      minutes: values.targetFinishMinutes,
      seconds: values.targetFinishSeconds,
    },
  )
  Object.assign(errors, raceValidation.errors)

  // 5. Program Duration
  let durationWeeks: number | null = null
  if (values.durationPreset === 'custom') {
    const durRaw = values.customDurationWeeks.trim()
    if (durRaw === '' || !/^\d+$/.test(durRaw)) {
      errors.duration = 'Enter a custom duration in whole weeks (2 to 36).'
    } else {
      const parsed = Number(durRaw)
      if (parsed < 2 || parsed > 36) {
        errors.duration = 'Custom duration must be between 2 and 36 weeks.'
      } else {
        durationWeeks = parsed
      }
    }
  } else {
    const preset = DURATION_PRESETS.find((item) => item.id === values.durationPreset)
    durationWeeks = preset?.weeks ?? 12
  }

  // 6. Training Availability
  if (values.trainingDaysPerWeek < 3 || values.trainingDaysPerWeek > 6) {
    errors.trainingDays = 'Training days per week must be between 3 and 6.'
  }

  const uniqueAvailableDays = DAYS_OF_WEEK.map((d) => d.id).filter((id) =>
    values.availableDays.includes(id),
  )

  if (uniqueAvailableDays.length === 0) {
    errors.availableDays = 'Select your available training days.'
  } else if (uniqueAvailableDays.length > values.trainingDaysPerWeek) {
    errors.availableDays = `Selected days (${uniqueAvailableDays.length}) cannot exceed training frequency (${values.trainingDaysPerWeek} days/week).`
  } else if (uniqueAvailableDays.length < values.trainingDaysPerWeek) {
    errors.availableDays = `Select exactly ${values.trainingDaysPerWeek} training days (currently ${uniqueAvailableDays.length} selected).`
  }

  if (!uniqueAvailableDays.includes(values.preferredLongRunDay)) {
    errors.longRunDay = 'Preferred long run day must be one of your selected training days.'
  }

  const isValid =
    Object.keys(errors).length === 0 &&
    easyPaceSecondsPerKm !== null &&
    currentWeeklyMileageKm !== null &&
    currentFrequency !== null &&
    raceValidation.distanceKm !== null &&
    raceValidation.totalSeconds !== null &&
    durationWeeks !== null

  if (!isValid) {
    return { isValid: false, errors, config: null }
  }

  return {
    isValid: true,
    errors: {},
    config: {
      easyPaceMinutes: values.easyPaceMinutes.trim() || '0',
      easyPaceSeconds: values.easyPaceSeconds.trim() || '00',
      easyPaceSecondsPerKm: easyPaceSecondsPerKm!,
      currentWeeklyMileageKm: currentWeeklyMileageKm!,
      currentFrequency: currentFrequency!,
      racePreset: values.racePreset,
      customDistanceKm: values.customDistanceKm.trim(),
      distanceKm: raceValidation.distanceKm!,
      distanceLabel: raceValidation.distanceLabel,
      targetFinishHours: values.targetFinishHours.trim() || '0',
      targetFinishMinutes: values.targetFinishMinutes.trim() || '00',
      targetFinishSeconds: values.targetFinishSeconds.trim() || '00',
      targetFinishTotalSeconds: raceValidation.totalSeconds!,
      durationPreset: values.durationPreset,
      customDurationWeeks: values.customDurationWeeks.trim(),
      durationWeeks: durationWeeks!,
      trainingDaysPerWeek: values.trainingDaysPerWeek,
      availableDays: uniqueAvailableDays,
      preferredLongRunDay: values.preferredLongRunDay,
      customIntervalPaceLabel: values.customIntervalPaceLabel.trim(),
    },
  }
}

/**
 * Assigns training phases dynamically based on duration and target distance.
 */
function buildPhaseMap(durationWeeks: number, distanceKm: number): TrainingPhaseId[] {
  const phases: TrainingPhaseId[] = []

  if (durationWeeks <= 4) {
    const taperWeeks = 1
    const devWeeks = durationWeeks - taperWeeks
    for (let i = 0; i < devWeeks; i++) phases.push('development')
    for (let i = 0; i < taperWeeks; i++) phases.push('taper')
    return phases
  }

  const isLongRace = distanceKm >= 30
  const isHalfOrLonger = distanceKm >= 18

  const taperWeeks =
    durationWeeks >= 16 && isLongRace
      ? 3
      : durationWeeks >= 8 && isHalfOrLonger
        ? 2
        : 1

  const remaining = durationWeeks - taperWeeks
  const peakWeeks = Math.max(1, Math.round(remaining * 0.22))
  const baseWeeks = Math.max(1, Math.round(remaining * (isLongRace ? 0.38 : 0.32)))
  const devWeeks = Math.max(1, remaining - peakWeeks - baseWeeks)

  for (let i = 0; i < baseWeeks; i++) phases.push('base')
  for (let i = 0; i < devWeeks; i++) phases.push('development')
  for (let i = 0; i < peakWeeks; i++) phases.push('peak')
  for (let i = 0; i < taperWeeks; i++) phases.push('taper')

  return phases.slice(0, durationWeeks)
}

function buildRealismNote(
  config: TrainingPlanConfig,
  targetRacePaceSecPerKm: number,
): string | null {
  const paceGap = config.easyPaceSecondsPerKm - targetRacePaceSecPerKm
  const isShortRace = config.distanceKm <= 10.5
  const maxComfortGap = isShortRace ? 95 : 75

  const notes: string[] = []

  if (paceGap > maxComfortGap) {
    notes.push(
      `Your target race pace (${formatPace(targetRacePaceSecPerKm)} /km) is significantly faster than your current easy pace (${formatPace(config.easyPaceSecondsPerKm)} /km). Consider evaluating whether this finish time fits your current timeline.`,
    )
  } else if (targetRacePaceSecPerKm > config.easyPaceSecondsPerKm + 30) {
    notes.push(
      `Your target race pace (${formatPace(targetRacePaceSecPerKm)} /km) is slower than your current easy pace (${formatPace(config.easyPaceSecondsPerKm)} /km), so this plan emphasizes comfortable aerobic consistency.`,
    )
  }

  if (config.distanceKm >= 40 && config.currentWeeklyMileageKm < 20 && config.durationWeeks < 12) {
    notes.push(
      'Preparing for a Full Marathon from under 20 km/week in fewer than 12 weeks carries elevated fatigue risk. Consider a longer build or conservative race-day goal.',
    )
  } else if (config.distanceKm >= 20 && config.currentWeeklyMileageKm < 12 && config.durationWeeks < 8) {
    notes.push(
      'Building toward Half Marathon distance from a low baseline in fewer than 8 weeks is demanding. Prioritize steady completion over aggressive pacing.',
    )
  }

  return notes.length > 0 ? notes.join(' ') : null
}

function getDayIndex(day: DayOfWeek): number {
  return DAYS_OF_WEEK.findIndex((d) => d.id === day)
}

function circularDayDistance(dayA: DayOfWeek, dayB: DayOfWeek): number {
  const diff = Math.abs(getDayIndex(dayA) - getDayIndex(dayB))
  return Math.min(diff, 7 - diff)
}

/**
 * Picks quality training days that are never adjacent to the long run day or each other.
 */
function selectQualityDays(
  availableDays: readonly DayOfWeek[],
  longRunDay: DayOfWeek,
  maxQualityCount: number,
): DayOfWeek[] {
  const candidates = availableDays.filter(
    (day) => day !== longRunDay && circularDayDistance(day, longRunDay) >= 2,
  )

  const chosen: DayOfWeek[] = []
  for (const candidate of candidates) {
    if (chosen.length >= maxQualityCount) break
    const tooCloseToExisting = chosen.some(
      (existing) => circularDayDistance(candidate, existing) < 2,
    )
    if (!tooCloseToExisting) {
      chosen.push(candidate)
    }
  }

  // Fallback if tightly packed schedule: pick the single day farthest from longRunDay
  if (chosen.length === 0 && maxQualityCount > 0) {
    const farthest = [...availableDays]
      .filter((d) => d !== longRunDay)
      .sort(
        (a, b) =>
          circularDayDistance(b, longRunDay) - circularDayDistance(a, longRunDay),
      )[0]
    if (farthest) chosen.push(farthest)
  }

  return chosen
}

export function generateTrainingPlan(
  config: TrainingPlanConfig,
): GeneratedTrainingPlan {
  const targetRacePaceSecPerKm =
    config.targetFinishTotalSeconds / config.distanceKm
  const phases = buildPhaseMap(config.durationWeeks, config.distanceKm)

  const shortProgramNote =
    config.durationWeeks <= 4
      ? `Because this is a short ${config.durationWeeks}-week plan, phases are simplified to Development and Taper. Short programs maintain readiness rather than guaranteeing major fitness jumps.`
      : null

  const realismNote = buildRealismNote(config, targetRacePaceSecPerKm)

  // Distance-aware conservative peak volume ceiling
  const maxGrowthMultiplier =
    config.distanceKm >= 40
      ? 1.6
      : config.distanceKm >= 20
        ? 1.5
        : config.distanceKm >= 10
          ? 1.4
          : 1.3
  const peakVolumeCap = Math.min(
    config.currentWeeklyMileageKm * maxGrowthMultiplier,
    config.distanceKm >= 40 ? 85 : config.distanceKm >= 20 ? 60 : 45,
  )
  const weeklyGrowthRate = config.durationWeeks >= 12 ? 0.06 : 0.05

  const easyPaceLabel = `${formatPace(config.easyPaceSecondsPerKm)} - ${formatPace(config.easyPaceSecondsPerKm + 15)} /km`
  const recoveryPaceLabel = `${formatPace(config.easyPaceSecondsPerKm + 15)} - ${formatPace(config.easyPaceSecondsPerKm + 30)} /km`
  const longRunPaceLabel = `${formatPace(config.easyPaceSecondsPerKm)} - ${formatPace(config.easyPaceSecondsPerKm + 15)} /km`
  const tempoPaceLabel = `${formatPace(Math.max(120, targetRacePaceSecPerKm - 5))} - ${formatPace(targetRacePaceSecPerKm + 5)} /km`
  const racePaceLabel = `${formatPace(targetRacePaceSecPerKm)} /km`
  const intervalPaceLabel =
    config.customIntervalPaceLabel ||
    'Manual / RPE 8-9 (adjust to fitness)'

  let rollingBuildVolume = config.currentWeeklyMileageKm
  let highestBuildVolume = config.currentWeeklyMileageKm

  const weeks: TrainingWeek[] = phases.map((phase, idx) => {
    const weekNumber = idx + 1
    const isTaper = phase === 'taper'
    const isRecoveryWeek =
      !isTaper &&
      config.durationWeeks >= 8 &&
      weekNumber % 4 === 0 &&
      phase !== 'peak'

    let targetWeekVolume: number
    if (isTaper) {
      const taperStartIdx = phases.indexOf('taper')
      const taperStep = idx - taperStartIdx
      const totalTaperWeeks = phases.length - taperStartIdx
      const taperRatio =
        totalTaperWeeks === 1
          ? 0.6
          : taperStep === totalTaperWeeks - 1
            ? 0.55
            : 0.75
      targetWeekVolume = Math.max(8, highestBuildVolume * taperRatio)
    } else if (isRecoveryWeek) {
      targetWeekVolume = Math.max(8, rollingBuildVolume * 0.8)
    } else {
      if (weekNumber > 1) {
        rollingBuildVolume = Math.min(
          peakVolumeCap,
          rollingBuildVolume * (1 + weeklyGrowthRate),
        )
      }
      highestBuildVolume = Math.max(highestBuildVolume, rollingBuildVolume)
      targetWeekVolume = rollingBuildVolume
    }

    // Long run capped cleanly relative to weekly volume and target distance
    const maxLongShare = config.trainingDaysPerWeek === 3 ? 0.42 : 0.35
    const maxLongDistanceCap =
      config.distanceKm >= 40
        ? 32
        : config.distanceKm >= 20
          ? 20
          : config.distanceKm >= 10
            ? 14
            : 10
    const longRunKm = roundHalfKm(
      Math.min(targetWeekVolume * maxLongShare, maxLongDistanceCap),
    )

    // Determine quality sessions for this week
    const allowTwoQuality =
      config.trainingDaysPerWeek >= 5 &&
      (phase === 'development' || phase === 'peak') &&
      !isRecoveryWeek
    const allowOneQuality =
      phase === 'development' ||
      phase === 'peak' ||
      (phase === 'taper' && weekNumber < config.durationWeeks)

    const desiredQualityCount = isRecoveryWeek
      ? 0
      : allowTwoQuality
        ? 2
        : allowOneQuality
          ? 1
          : 0

    const qualityDays = selectQualityDays(
      config.availableDays,
      config.preferredLongRunDay,
      desiredQualityCount,
    )

    const remainingRunDays = config.availableDays.filter(
      (day) => day !== config.preferredLongRunDay && !qualityDays.includes(day),
    )

    // Allocate distances across quality + easy/recovery runs
    const remainingVolumeAfterLong = Math.max(4, targetWeekVolume - longRunKm)
    const nonLongRunCount = qualityDays.length + remainingRunDays.length
    const baseNonLongKm =
      nonLongRunCount > 0 ? remainingVolumeAfterLong / nonLongRunCount : 4

    // Identify one recovery day after the long run when running 5-6 days/week
    const recoveryDay =
      config.trainingDaysPerWeek >= 5 && remainingRunDays.length > 0
        ? remainingRunDays.find(
            (day) => circularDayDistance(day, config.preferredLongRunDay) === 1,
          ) ?? remainingRunDays[0]
        : null

    const workouts: PlannedWorkout[] = DAYS_OF_WEEK.map(({ id: day }) => {
      const workoutId = `w${weekNumber}-${day}`

      if (!config.availableDays.includes(day)) {
        // Offer optional light strength on 1 mid-week rest day in Base/Dev, otherwise pure Rest Day
        const isMidWeekStrength =
          day === 'wednesday' &&
          (phase === 'base' || phase === 'development') &&
          !isRecoveryWeek &&
          config.trainingDaysPerWeek <= 4

        if (isMidWeekStrength) {
          return {
            id: workoutId,
            dayOfWeek: day,
            title: 'Runner Strength & Mobility',
            type: 'strength',
            distanceKm: null,
            durationMinutes: 25,
            targetPaceLabel: 'Low impact · Bodyweight',
            description:
              '25 min hip stability, single-leg balance, calf raises, and core work to support running posture.',
            purpose: 'Build muscular durability without adding impact mileage.',
            intensity: 'low' satisfies WorkoutIntensity,
            status: 'planned',
          }
        }

        return {
          id: workoutId,
          dayOfWeek: day,
          title: 'Rest Day',
          type: 'rest',
          distanceKm: null,
          durationMinutes: null,
          targetPaceLabel: 'Full recovery',
          description:
            'Complete rest from running. Optional light walking or gentle stretching.',
          purpose: 'Allow muscles and connective tissues to adapt to training load.',
          intensity: 'rest' satisfies WorkoutIntensity,
          status: 'planned',
        }
      }

      if (day === config.preferredLongRunDay) {
        const isPeakLong = phase === 'peak' && !isTaper
        return {
          id: workoutId,
          dayOfWeek: day,
          title: isTaper
            ? 'Taper Endurance Run'
            : isPeakLong
              ? 'Peak Long Run'
              : 'Aerobic Long Run',
          type: 'long',
          distanceKm: longRunKm,
          durationMinutes: null,
          targetPaceLabel: longRunPaceLabel,
          description: isPeakLong
            ? `Run ${longRunKm} km at comfortable aerobic effort. Keep the opening half relaxed and hold steady form in the final kilometers.`
            : `Run ${longRunKm} km at a relaxed, conversational long-run rhythm. Practice hydration habits along the way.`,
          purpose: 'Develop aerobic endurance and time-on-feet durability.',
          intensity: 'moderate' satisfies WorkoutIntensity,
          status: 'planned',
        }
      }

      const qualityIndex = qualityDays.indexOf(day)
      if (qualityIndex !== -1) {
        const qualityKm = roundHalfKm(baseNonLongKm * 1.05)

        if (phase === 'peak' && qualityIndex === 0) {
          return {
            id: workoutId,
            dayOfWeek: day,
            title: 'Race Pace Practice',
            type: 'race-pace',
            distanceKm: qualityKm,
            durationMinutes: null,
            targetPaceLabel: racePaceLabel,
            description: `10 min easy warm-up, steady middle section practicing ${racePaceLabel} rhythm, and 10 min easy cooldown (total ~${qualityKm} km).`,
            purpose: 'Build familiarity and composure at target race rhythm.',
            intensity: 'moderately-hard' satisfies WorkoutIntensity,
            status: 'planned',
          }
        }

        if (qualityIndex === 1 && (phase === 'development' || phase === 'peak')) {
          return {
            id: workoutId,
            dayOfWeek: day,
            title: 'Structured Interval Session',
            type: 'interval',
            distanceKm: qualityKm,
            durationMinutes: null,
            targetPaceLabel: intervalPaceLabel,
            description: `15 min easy warm-up, repeated 400m-800m brisk intervals with equal jog recovery, and 10 min cooldown (total ~${qualityKm} km). Adjust pace to current fitness.`,
            purpose: 'Develop running economy and controlled speed turnover.',
            intensity: 'hard' satisfies WorkoutIntensity,
            status: 'planned',
          }
        }

        if (phase === 'taper') {
          return {
            id: workoutId,
            dayOfWeek: day,
            title: 'Short Race-Pace Tune-Up',
            type: 'race-pace',
            distanceKm: roundHalfKm(Math.min(qualityKm, 6)),
            durationMinutes: null,
            targetPaceLabel: racePaceLabel,
            description:
              'Easy warm-up, 2-3 short controlled kilometers at target race pace, and relaxed cooldown to stay sharp without fatigue.',
            purpose: 'Maintain leg turnover while shedding taper fatigue.',
            intensity: 'moderate' satisfies WorkoutIntensity,
            status: 'planned',
          }
        }

        return {
          id: workoutId,
          dayOfWeek: day,
          title: 'Tempo Run',
          type: 'tempo',
          distanceKm: qualityKm,
          durationMinutes: 35,
          targetPaceLabel: tempoPaceLabel,
          description: `10 min easy warm-up, 15-20 min sustained comfortably hard tempo block, and 10 min easy cooldown (~${qualityKm} km).`,
          purpose: 'Practice sustained aerobic-threshold rhythm and pace control.',
          intensity: 'moderately-hard' satisfies WorkoutIntensity,
          status: 'planned',
        }
      }

      if (day === recoveryDay) {
        const recKm = roundHalfKm(Math.max(3, baseNonLongKm * 0.75))
        return {
          id: workoutId,
          dayOfWeek: day,
          title: 'Recovery Run',
          type: 'recovery',
          distanceKm: recKm,
          durationMinutes: null,
          targetPaceLabel: recoveryPaceLabel,
          description: `Easy ${recKm} km shakeout at very relaxed effort. Keep breathing completely comfortable.`,
          purpose: 'Promote circulation and active recovery between key sessions.',
          intensity: 'low' satisfies WorkoutIntensity,
          status: 'planned',
        }
      }

      const easyKm = roundHalfKm(baseNonLongKm)
      return {
        id: workoutId,
        dayOfWeek: day,
        title: isRecoveryWeek ? 'Easy Aerobic Run (Cutback)' : 'Easy Run',
        type: 'easy',
        distanceKm: easyKm,
        durationMinutes: null,
        targetPaceLabel: easyPaceLabel,
        description: `Run ${easyKm} km at your conversational easy pace. Keep effort relaxed and consistent.`,
        purpose: 'Build consistent aerobic volume without accumulating excess fatigue.',
        intensity: 'low' satisfies WorkoutIntensity,
        status: 'planned',
      }
    })

    const plannedDistanceKm = Number(
      workouts
        .reduce((sum, w) => sum + (w.distanceKm ?? 0), 0)
        .toFixed(1),
    )
    const trainingSessionCount = workouts.filter(
      (w) => w.type !== 'rest',
    ).length
    const restDayCount = workouts.filter((w) => w.type === 'rest').length

    return {
      weekNumber,
      phase,
      phaseLabel: PHASE_LABELS[phase],
      isRecoveryWeek,
      plannedDistanceKm,
      trainingSessionCount,
      restDayCount,
      workouts,
    }
  })

  return {
    id: `plan-${Date.now()}`,
    createdAt: new Date().toISOString(),
    config,
    targetRacePaceSecondsPerKm: targetRacePaceSecPerKm,
    realismNote,
    shortProgramNote,
    weeks,
    currentWeekNumber: 1,
  }
}

export function configToFormValues(
  config: TrainingPlanConfig,
): TrainingPlanFormValues {
  return {
    easyPaceMinutes: config.easyPaceMinutes,
    easyPaceSeconds: config.easyPaceSeconds,
    currentWeeklyMileageKm: String(config.currentWeeklyMileageKm),
    currentFrequency: String(config.currentFrequency),
    racePreset: config.racePreset,
    customDistanceKm: config.customDistanceKm,
    targetFinishHours: config.targetFinishHours,
    targetFinishMinutes: config.targetFinishMinutes,
    targetFinishSeconds: config.targetFinishSeconds,
    durationPreset: config.durationPreset,
    customDurationWeeks: config.customDurationWeeks,
    trainingDaysPerWeek: config.trainingDaysPerWeek,
    availableDays: [...config.availableDays],
    preferredLongRunDay: config.preferredLongRunDay,
    customIntervalPaceLabel: config.customIntervalPaceLabel,
  }
}
