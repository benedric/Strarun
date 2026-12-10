import type {
  DistancePreset,
  DistancePresetId,
  DistanceUnit,
  PaceCalculationResult,
  PaceValidationErrors,
  SplitRow,
  TargetTimeFields,
} from '../types/pace'
import { formatDistance, KM_PER_MILE } from './timeFormatter'

const FLOAT_EPSILON = 1e-7

export const DISTANCE_PRESETS: readonly DistancePreset[] = [
  { id: '5k', label: '5K', shortLabel: '5 km', distanceKm: 5 },
  { id: '10k', label: '10K', shortLabel: '10 km', distanceKm: 10 },
  {
    id: 'half-marathon',
    label: 'Half Marathon',
    shortLabel: '21.1 km',
    distanceKm: 21.1,
  },
  {
    id: 'marathon',
    label: 'Full Marathon',
    shortLabel: '42.195 km',
    distanceKm: 42.195,
  },
  {
    id: 'custom',
    label: 'Custom Distance',
    shortLabel: 'Enter km',
    distanceKm: null,
  },
] as const

export const SAMPLE_PACE_EXAMPLE = {
  presetId: 'half-marathon' as DistancePresetId,
  customDistanceKm: '',
  timeFields: {
    hours: '1',
    minutes: '58',
    seconds: '0',
  } satisfies TargetTimeFields,
} as const

export interface PaceValidationResult {
  isValid: boolean
  errors: PaceValidationErrors
  distanceKm: number | null
  distanceLabel: string
  totalSeconds: number | null
}

function parseNonNegativeIntegerField(raw: string): {
  valid: boolean
  value: number
  isEmpty: boolean
} {
  const trimmed = raw.trim()
  if (trimmed === '') {
    return { valid: true, value: 0, isEmpty: true }
  }
  if (!/^\d+$/.test(trimmed)) {
    return { valid: false, value: Number.NaN, isEmpty: false }
  }
  const parsed = Number(trimmed)
  if (!Number.isFinite(parsed) || parsed < 0) {
    return { valid: false, value: Number.NaN, isEmpty: false }
  }
  return { valid: true, value: parsed, isEmpty: false }
}

export function validatePaceInputs(
  presetId: DistancePresetId,
  customDistanceInput: string,
  timeFields: TargetTimeFields,
): PaceValidationResult {
  const errors: PaceValidationErrors = {}
  let distanceKm: number | null = null
  let distanceLabel = ''

  if (presetId === 'custom') {
    const trimmedDistance = customDistanceInput.trim()
    if (trimmedDistance === '') {
      errors.distance = 'Enter a custom race distance in kilometers.'
    } else {
      const parsedDistance = Number(trimmedDistance)
      if (!Number.isFinite(parsedDistance)) {
        errors.distance = 'Distance must be a valid number.'
      } else if (parsedDistance <= 0) {
        errors.distance = 'Distance must be greater than zero.'
      } else {
        distanceKm = parsedDistance
        distanceLabel = `Custom (${formatDistance(parsedDistance, 3)} km)`
      }
    }
  } else {
    const preset = DISTANCE_PRESETS.find((item) => item.id === presetId)
    if (preset && preset.distanceKm !== null) {
      distanceKm = preset.distanceKm
      distanceLabel = `${preset.label} (${preset.shortLabel})`
    } else {
      errors.distance = 'Select a valid race distance.'
    }
  }

  const hoursParsed = parseNonNegativeIntegerField(timeFields.hours)
  const minutesParsed = parseNonNegativeIntegerField(timeFields.minutes)
  const secondsParsed = parseNonNegativeIntegerField(timeFields.seconds)

  const allTimeFieldsEmpty =
    hoursParsed.isEmpty && minutesParsed.isEmpty && secondsParsed.isEmpty

  if (!hoursParsed.valid) {
    errors.hours = 'Hours must be 0 or greater.'
  }
  if (!minutesParsed.valid || minutesParsed.value > 59) {
    errors.minutes = 'Minutes must be between 0 and 59.'
  }
  if (!secondsParsed.valid || secondsParsed.value > 59) {
    errors.seconds = 'Seconds must be between 0 and 59.'
  }

  let totalSeconds: number | null = null

  if (allTimeFieldsEmpty) {
    errors.time = 'Enter a target finish time greater than 00:00:00.'
  } else if (!errors.hours && !errors.minutes && !errors.seconds) {
    const computedSeconds =
      hoursParsed.value * 3600 + minutesParsed.value * 60 + secondsParsed.value
    if (!Number.isFinite(computedSeconds) || computedSeconds <= 0) {
      errors.time = 'Target finish time must be greater than zero.'
    } else {
      totalSeconds = computedSeconds
    }
  }

  const isValid =
    Object.keys(errors).length === 0 &&
    distanceKm !== null &&
    totalSeconds !== null

  return {
    isValid,
    errors,
    distanceKm,
    distanceLabel,
    totalSeconds,
  }
}

export function calculateRacePaceAndSplits(
  distanceKm: number,
  totalSeconds: number,
  unit: DistanceUnit,
  distanceLabel?: string,
): PaceCalculationResult {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0) {
    throw new Error('Distance in kilometers must be a finite number greater than zero.')
  }
  if (!Number.isFinite(totalSeconds) || totalSeconds <= 0) {
    throw new Error('Total time in seconds must be a finite number greater than zero.')
  }

  const averagePaceSecondsPerKm = totalSeconds / distanceKm
  const unitDistanceInKm = unit === 'km' ? 1 : KM_PER_MILE
  const averagePaceSecondsPerUnit = averagePaceSecondsPerKm * unitDistanceInKm
  const distanceInUnit = distanceKm / unitDistanceInKm

  const splits: SplitRow[] = []
  let remainingKm = distanceKm
  let cumulativeTimeSeconds = 0
  let cumulativeDistance = 0
  let splitIndex = 0

  while (remainingKm > FLOAT_EPSILON) {
    splitIndex += 1
    const segmentDistanceKm = Math.min(unitDistanceInKm, remainingKm)
    const segmentDistance = segmentDistanceKm / unitDistanceInKm
    const splitTimeSeconds = averagePaceSecondsPerKm * segmentDistanceKm

    cumulativeTimeSeconds += splitTimeSeconds
    cumulativeDistance += segmentDistance
    remainingKm -= segmentDistanceKm

    const isFinal = remainingKm <= FLOAT_EPSILON
    const isPartial = segmentDistanceKm < unitDistanceInKm - 1e-5
    const unitPrefix = unit === 'km' ? 'KM' : 'MI'

    const label = isFinal
      ? isPartial
        ? `Finish (${formatDistance(cumulativeDistance, 2)} ${unit})`
        : `${unitPrefix} ${splitIndex} (Finish)`
      : `${unitPrefix} ${splitIndex}`

    splits.push({
      splitNumber: splitIndex,
      label,
      segmentDistance,
      segmentDistanceKm,
      cumulativeDistance,
      paceSecondsPerUnit: averagePaceSecondsPerUnit,
      splitTimeSeconds,
      cumulativeTimeSeconds,
      isPartial,
      isFinal,
    })
  }

  const hoursTotal = totalSeconds / 3600
  const averageSpeedKmh = distanceKm / hoursTotal
  const averageSpeedUnitPerHour = distanceInUnit / hoursTotal

  return {
    distanceKm,
    distanceInUnit,
    distanceLabel: distanceLabel ?? `${formatDistance(distanceKm, 3)} km`,
    unit,
    totalSeconds,
    averagePaceSecondsPerKm,
    averagePaceSecondsPerUnit,
    averageSpeedKmh,
    averageSpeedUnitPerHour,
    totalSplits: splits.length,
    estimatedFinishSeconds: cumulativeTimeSeconds,
    splits,
  }
}
