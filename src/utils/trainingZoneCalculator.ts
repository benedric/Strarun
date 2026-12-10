import type { DistancePresetId, DistanceUnit, TargetTimeFields } from '../types/pace'
import type {
  IntervalPaceFields,
  IntervalValidationResult,
  PaceRangeSeconds,
  TrainingZoneItem,
  TrainingZonesResult,
} from '../types/trainingZones'
import {
  formatDuration,
  formatPace,
  getUnitLabel,
  KM_PER_MILE,
} from './timeFormatter'

export const OPTIONAL_INTERVAL_OFFSET_SEC_PER_KM = 15

export const SAMPLE_TRAINING_ZONES_EXAMPLE = {
  presetId: 'half-marathon' as DistancePresetId,
  customDistanceKm: '',
  timeFields: {
    hours: '1',
    minutes: '58',
    seconds: '0',
  } satisfies TargetTimeFields,
} as const

export function convertPaceToUnit(
  secondsPerKm: number,
  unit: DistanceUnit,
): number {
  return unit === 'km' ? secondsPerKm : secondsPerKm * KM_PER_MILE
}

export function convertPaceFromUnitToKm(
  secondsPerUnit: number,
  unit: DistanceUnit,
): number {
  return unit === 'km' ? secondsPerUnit : secondsPerUnit / KM_PER_MILE
}

export function formatPaceRange(
  range: PaceRangeSeconds,
  unit: DistanceUnit,
): string {
  const unitLabel = getUnitLabel(unit)
  return `${formatPace(range.minSecondsPerUnit)} /${unitLabel} - ${formatPace(range.maxSecondsPerUnit)} /${unitLabel}`
}

export function secondsToIntervalFields(
  secondsPerUnit: number,
): IntervalPaceFields {
  const rounded = Math.max(1, Math.round(secondsPerUnit))
  const minutes = Math.floor(rounded / 60)
  const seconds = rounded % 60
  return {
    minutes: String(minutes),
    seconds: String(seconds).padStart(2, '0'),
  }
}

export function validateIntervalPaceFields(
  fields: IntervalPaceFields,
): IntervalValidationResult {
  const minRaw = fields.minutes.trim()
  const secRaw = fields.seconds.trim()

  if (minRaw === '' && secRaw === '') {
    return { isValid: true, isEmpty: true, secondsPerUnit: null }
  }

  if (minRaw !== '' && !/^\d+$/.test(minRaw)) {
    return {
      isValid: false,
      isEmpty: false,
      error: 'Interval minutes must be a non-negative whole number.',
      secondsPerUnit: null,
    }
  }

  if (secRaw !== '' && !/^\d+$/.test(secRaw)) {
    return {
      isValid: false,
      isEmpty: false,
      error: 'Interval seconds must be a whole number between 0 and 59.',
      secondsPerUnit: null,
    }
  }

  const minutes = minRaw === '' ? 0 : Number(minRaw)
  const seconds = secRaw === '' ? 0 : Number(secRaw)

  if (!Number.isFinite(minutes) || minutes < 0) {
    return {
      isValid: false,
      isEmpty: false,
      error: 'Interval minutes cannot be negative.',
      secondsPerUnit: null,
    }
  }

  if (!Number.isFinite(seconds) || seconds < 0 || seconds > 59) {
    return {
      isValid: false,
      isEmpty: false,
      error: 'Interval seconds must be between 0 and 59.',
      secondsPerUnit: null,
    }
  }

  const totalSeconds = minutes * 60 + seconds
  if (totalSeconds <= 0) {
    return {
      isValid: false,
      isEmpty: false,
      error: 'Interval pace must be greater than 00:00.',
      secondsPerUnit: null,
    }
  }

  return {
    isValid: true,
    isEmpty: false,
    secondsPerUnit: totalSeconds,
  }
}

function makeRange(
  minSecondsPerKm: number,
  maxSecondsPerKm: number,
  unit: DistanceUnit,
): PaceRangeSeconds {
  const safeMin = Math.max(1, minSecondsPerKm)
  const safeMax = Math.max(safeMin, maxSecondsPerKm)
  return {
    minSecondsPerKm: safeMin,
    maxSecondsPerKm: safeMax,
    minSecondsPerUnit: convertPaceToUnit(safeMin, unit),
    maxSecondsPerUnit: convertPaceToUnit(safeMax, unit),
  }
}

export function getOptionalIntervalEstimateSecondsPerKm(
  racePaceSecondsPerKm: number,
): number {
  return Math.max(60, racePaceSecondsPerKm - OPTIONAL_INTERVAL_OFFSET_SEC_PER_KM)
}

export function calculateTrainingZones(
  distanceKm: number,
  totalRaceTimeSeconds: number,
  unit: DistanceUnit,
  distanceLabel: string,
  manualIntervalSecondsPerKm: number | null,
): TrainingZonesResult {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0) {
    throw new Error('Distance in kilometers must be greater than zero.')
  }
  if (!Number.isFinite(totalRaceTimeSeconds) || totalRaceTimeSeconds <= 0) {
    throw new Error('Target race time must be greater than zero.')
  }

  const racePaceSecondsPerKm = totalRaceTimeSeconds / distanceKm
  const racePaceSecondsPerUnit = convertPaceToUnit(racePaceSecondsPerKm, unit)

  const recoveryRange = makeRange(
    racePaceSecondsPerKm + 45,
    racePaceSecondsPerKm + 60,
    unit,
  )
  const easyRange = makeRange(
    racePaceSecondsPerKm + 45,
    racePaceSecondsPerKm + 60,
    unit,
  )
  const aerobicRange = makeRange(
    racePaceSecondsPerKm + 25,
    racePaceSecondsPerKm + 40,
    unit,
  )
  const tempoRange = makeRange(
    Math.max(1, racePaceSecondsPerKm - 5),
    racePaceSecondsPerKm + 5,
    unit,
  )

  const manualIntervalSecondsPerUnit =
    manualIntervalSecondsPerKm !== null
      ? convertPaceToUnit(manualIntervalSecondsPerKm, unit)
      : null

  const zones: TrainingZoneItem[] = [
    {
      id: 'recovery',
      zoneLabel: 'Zone 1',
      name: 'Recovery Run',
      badgeVariant: 'neutral',
      accentClass: 'text-text-primary',
      paceRange: recoveryRange,
      isManual: false,
      purposes: [
        'Low-intensity running',
        'Active recovery',
        'Comfortable effort',
      ],
      effortDescription:
        'Very relaxed, conversational breathing with minimal muscular strain.',
      exampleSession: '20-35 min gentle shakeout after demanding workouts.',
      workoutBlocks: [
        { phase: 'Warm-up', detail: 'Easy warm-up walk or light jog (5 min).' },
        {
          phase: 'Main Set',
          detail: 'Comfortable recovery running within the estimated range.',
        },
        {
          phase: 'Cooldown',
          detail: 'Optional easy walk and light mobility.',
        },
      ],
    },
    {
      id: 'easy',
      zoneLabel: 'Zone 2',
      name: 'Easy Run',
      badgeVariant: 'success',
      accentClass: 'text-success',
      paceRange: easyRange,
      isManual: false,
      purposes: [
        'Build aerobic consistency',
        'Support weekly running volume',
        'Maintain comfortable effort',
      ],
      effortDescription:
        'Relaxed conversational effort sustainable throughout the week.',
      exampleSession: '30-50 min continuous easy running.',
      workoutBlocks: [
        {
          phase: 'Continuous Run',
          detail: 'Easy continuous running at a controlled, relaxed rhythm.',
        },
        {
          phase: 'Duration',
          detail: 'Adjust total minutes below to match your weekly volume.',
        },
      ],
    },
    {
      id: 'aerobic',
      zoneLabel: 'Zone 3',
      name: 'Aerobic / Long Run',
      badgeVariant: 'neutral',
      accentClass: 'text-text-primary',
      paceRange: aerobicRange,
      isManual: false,
      purposes: [
        'Develop aerobic endurance',
        'Build long-distance capacity',
        'Maintain controlled effort',
      ],
      effortDescription:
        'Steady, controlled effort that feels sustainable over extended duration.',
      exampleSession: '60-110 min steady long run with controlled opening.',
      workoutBlocks: [
        {
          phase: 'Opening',
          detail: 'Easy opening pace to settle rhythm without rushing.',
        },
        {
          phase: 'Steady Section',
          detail: 'Steady aerobic section held smoothly within target range.',
        },
        {
          phase: 'Finish',
          detail: 'Comfortable finish with relaxed form and steady cadence.',
        },
      ],
    },
    {
      id: 'tempo',
      zoneLabel: 'Zone 4',
      name: 'Tempo Run',
      badgeVariant: 'primary',
      accentClass: 'text-primary',
      paceRange: tempoRange,
      isManual: false,
      purposes: [
        'Practice sustained running effort',
        'Improve pace control',
        'Develop tolerance for moderately hard efforts',
      ],
      effortDescription:
        'Comfortably hard, focused effort where only short phrases are comfortable.',
      exampleSession: '10-15 min warm-up, 15-30 min tempo block, 10 min cooldown.',
      workoutBlocks: [
        { phase: 'Warm-up', detail: '10-15 minutes easy jogging plus light strides.' },
        {
          phase: 'Tempo Block',
          detail: '15-30 minutes sustained running within the estimated tempo range.',
        },
        { phase: 'Cooldown', detail: '10 minutes easy jogging to bring effort down.' },
      ],
    },
    {
      id: 'interval',
      zoneLabel: 'Zone 5',
      name: 'Interval Training',
      badgeVariant: 'danger',
      accentClass: 'text-danger',
      paceRange: null,
      isManual: true,
      purposes: [
        'Structured faster-paced repetitions',
        'Configurable to your experience and recent fitness',
        'Paired with planned recovery intervals',
      ],
      effortDescription:
        'Hard, controlled repetitions separated by full or active jog recoveries. Not prescribed automatically from race pace alone.',
      exampleSession:
        'Warm-up, repeated work intervals at your configured pace with recovery jogs, and cooldown.',
      workoutBlocks: [
        { phase: 'Warm-up', detail: 'Easy jog and dynamic drills before fast work.' },
        {
          phase: 'Work Intervals',
          detail: 'Repeated work intervals at your manually configured pace.',
        },
        {
          phase: 'Recovery Intervals',
          detail: 'Jog or walk recovery between repetitions to maintain form.',
        },
        { phase: 'Cooldown', detail: 'Easy jogging to finish the session smoothly.' },
      ],
    },
  ]

  return {
    distanceKm,
    distanceLabel,
    totalRaceTimeSeconds,
    unit,
    racePaceSecondsPerKm,
    racePaceSecondsPerUnit,
    manualIntervalSecondsPerKm,
    manualIntervalSecondsPerUnit,
    zones,
  }
}

export function buildTrainingZonesClipboardText(
  result: TrainingZonesResult,
): string {
  const unitLabel = getUnitLabel(result.unit)
  const intervalText =
    result.manualIntervalSecondsPerUnit !== null
      ? `${formatPace(result.manualIntervalSecondsPerUnit)} /${unitLabel} (manual)`
      : 'Not set (manual configuration)'

  const lines = [
    'STRARUN | Training Zone Generator (Estimated Training Pace Guidance)',
    `Reference Race: ${result.distanceLabel} | Target Time: ${formatDuration(result.totalRaceTimeSeconds, true)}`,
    `Reference Race Pace: ${formatPace(result.racePaceSecondsPerUnit)} /${unitLabel}`,
    '',
    ...result.zones.map((zone) => {
      const paceText = zone.paceRange
        ? formatPaceRange(zone.paceRange, result.unit)
        : intervalText
      return `${zone.zoneLabel} - ${zone.name}: ${paceText} | ${zone.exampleSession}`
    }),
  ]

  return lines.join('\n')
}

export function buildTrainingZonesCsv(result: TrainingZonesResult): string {
  const unitLabel = getUnitLabel(result.unit)
  const intervalText =
    result.manualIntervalSecondsPerUnit !== null
      ? `${formatPace(result.manualIntervalSecondsPerUnit)} /${unitLabel} (manual)`
      : 'Manual input required'

  const meta = [
    'Note,"Estimated training pace guidance based on target race pace"',
    `Reference Race,"${result.distanceLabel}"`,
    `Target Finish Time,${formatDuration(result.totalRaceTimeSeconds, true)}`,
    `Reference Race Pace,${formatPace(result.racePaceSecondsPerUnit)} /${unitLabel}`,
    '',
  ]

  const header = [
    'Zone',
    'Name',
    `Estimated Pace Range (/${unitLabel})`,
    'Purpose',
    'Example Session',
  ].join(',')

  const rows = result.zones.map((zone) => {
    const paceText = zone.paceRange
      ? formatPaceRange(zone.paceRange, result.unit)
      : intervalText
    return [
      `"${zone.zoneLabel}"`,
      `"${zone.name}"`,
      `"${paceText}"`,
      `"${zone.purposes.join('; ')}"`,
      `"${zone.exampleSession}"`,
    ].join(',')
  })

  return [...meta, header, ...rows].join('\n')
}
