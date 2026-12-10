import type {
  DistancePresetId,
  DistanceUnit,
  TargetTimeFields,
} from '../types/pace'
import type {
  RaceStrategyComparisonResult,
  StrategyConfigValidationErrors,
  StrategyMetadata,
  StrategySimulationResult,
  StrategySplitRow,
  StrategyType,
} from '../types/raceStrategy'
import { validatePaceInputs } from './paceCalculator'
import {
  formatDistance,
  formatDistanceFixed,
  formatDuration,
  formatPace,
  getUnitLabel,
  KM_PER_MILE,
} from './timeFormatter'

const FLOAT_EPSILON = 1e-7

export const MIN_VARIATION_SEC_PER_KM = 5
export const MAX_VARIATION_SEC_PER_KM = 60
export const DEFAULT_VARIATION_SEC_PER_KM = 20

export const MIN_TRANSITION_PERCENT = 30
export const MAX_TRANSITION_PERCENT = 70
export const DEFAULT_TRANSITION_PERCENT = 50

export const STRATEGY_METADATA: Record<StrategyType, StrategyMetadata> = {
  even: {
    id: 'even',
    label: 'Even Split',
    shortLabel: 'Even',
    description: 'Consistent pacing from start to finish.',
  },
  negative: {
    id: 'negative',
    label: 'Negative Split',
    shortLabel: 'Negative',
    description: 'Conservative start and stronger finish.',
  },
  positive: {
    id: 'positive',
    label: 'Positive Split',
    shortLabel: 'Positive',
    description: 'Faster start and controlled slowdown.',
  },
}

export const STRATEGY_ORDER: readonly StrategyType[] = [
  'even',
  'negative',
  'positive',
] as const

export const SAMPLE_STRATEGY_EXAMPLE = {
  presetId: 'half-marathon' as DistancePresetId,
  customDistanceKm: '',
  timeFields: {
    hours: '1',
    minutes: '58',
    seconds: '0',
  } satisfies TargetTimeFields,
  variationSecondsPerKm: DEFAULT_VARIATION_SEC_PER_KM,
  transitionPercent: DEFAULT_TRANSITION_PERCENT,
} as const

export interface StrategyValidationResult {
  isValid: boolean
  errors: StrategyConfigValidationErrors
  distanceKm: number | null
  distanceLabel: string
  totalSeconds: number | null
  variationSecondsPerKm: number | null
  transitionPercent: number | null
}

export function validateStrategyInputs(
  presetId: DistancePresetId,
  customDistanceInput: string,
  timeFields: TargetTimeFields,
  variationSecondsPerKm: number,
  transitionPercent: number,
): StrategyValidationResult {
  const baseValidation = validatePaceInputs(
    presetId,
    customDistanceInput,
    timeFields,
  )

  const errors: StrategyConfigValidationErrors = { ...baseValidation.errors }
  let validVariation: number | null = null
  let validTransition: number | null = null

  if (
    !Number.isFinite(variationSecondsPerKm) ||
    variationSecondsPerKm < MIN_VARIATION_SEC_PER_KM ||
    variationSecondsPerKm > MAX_VARIATION_SEC_PER_KM
  ) {
    errors.variation = `Pace variation must be between ${MIN_VARIATION_SEC_PER_KM} and ${MAX_VARIATION_SEC_PER_KM} sec/km.`
  } else {
    validVariation = variationSecondsPerKm
  }

  if (
    !Number.isFinite(transitionPercent) ||
    transitionPercent < MIN_TRANSITION_PERCENT ||
    transitionPercent > MAX_TRANSITION_PERCENT
  ) {
    errors.transition = `Transition point must be between ${MIN_TRANSITION_PERCENT}% and ${MAX_TRANSITION_PERCENT}%.`
  } else {
    validTransition = transitionPercent
  }

  const isValid =
    Object.keys(errors).length === 0 &&
    baseValidation.distanceKm !== null &&
    baseValidation.totalSeconds !== null &&
    validVariation !== null &&
    validTransition !== null

  return {
    isValid,
    errors,
    distanceKm: baseValidation.distanceKm,
    distanceLabel: baseValidation.distanceLabel,
    totalSeconds: baseValidation.totalSeconds,
    variationSecondsPerKm: validVariation,
    transitionPercent: validTransition,
  }
}

/**
 * Smooth C-infinity progression u(p) in [0, 1] with u(0)=0, u(t)=0.5, u(1)=1.
 * Avoids any abrupt jump at the transition point t = transitionPercent / 100.
 */
function smoothTransitionProgress(
  normalizedPosition: number,
  transitionFraction: number,
): number {
  const clampedP = Math.max(0, Math.min(1, normalizedPosition))
  const clampedT = Math.max(0.3, Math.min(0.7, transitionFraction))
  const exponent = Math.log(0.5) / Math.log(clampedT)
  const warped = Math.pow(clampedP, exponent)
  return 0.5 * (1 - Math.cos(Math.PI * warped))
}

interface RawSegment {
  splitNumber: number
  segmentDistanceKm: number
  segmentDistance: number
  cumulativeDistance: number
  midpointDistance: number
  midpointFraction: number
  isPartial: boolean
  isFinal: boolean
  label: string
}

function buildSegments(distanceKm: number, unit: DistanceUnit): RawSegment[] {
  const unitDistanceInKm = unit === 'km' ? 1 : KM_PER_MILE
  const segments: RawSegment[] = []

  let remainingKm = distanceKm
  let coveredKm = 0
  let cumulativeDistance = 0
  let splitIndex = 0

  while (remainingKm > FLOAT_EPSILON) {
    splitIndex += 1
    const segmentDistanceKm = Math.min(unitDistanceInKm, remainingKm)
    const segmentDistance = segmentDistanceKm / unitDistanceInKm
    const midpointKm = coveredKm + segmentDistanceKm / 2

    coveredKm += segmentDistanceKm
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

    segments.push({
      splitNumber: splitIndex,
      segmentDistanceKm,
      segmentDistance,
      cumulativeDistance,
      midpointDistance: midpointKm / unitDistanceInKm,
      midpointFraction: midpointKm / distanceKm,
      isPartial,
      isFinal,
      label,
    })
  }

  return segments
}

export function simulateSingleStrategy(
  strategy: StrategyType,
  distanceKm: number,
  targetTotalSeconds: number,
  unit: DistanceUnit,
  variationSecondsPerKm: number,
  transitionPercent: number,
  distanceLabel?: string,
): StrategySimulationResult {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0) {
    throw new Error('Distance must be greater than zero.')
  }
  if (!Number.isFinite(targetTotalSeconds) || targetTotalSeconds <= 0) {
    throw new Error('Target finish time must be greater than zero.')
  }

  const basePaceSecondsPerKm = targetTotalSeconds / distanceKm
  const unitDistanceInKm = unit === 'km' ? 1 : KM_PER_MILE
  const distanceInUnit = distanceKm / unitDistanceInKm
  const transitionFraction = transitionPercent / 100
  const segments = buildSegments(distanceKm, unit)

  // Guard: keep every raw pace strictly positive even for very fast base paces
  const safeHalfVariation = Math.min(
    variationSecondsPerKm / 2,
    basePaceSecondsPerKm * 0.45,
  )

  // Step 1 & 2: Compute raw pacing profile and raw durations
  const rawDurations: number[] = []
  let totalRawSeconds = 0

  for (const seg of segments) {
    let offsetSecondsPerKm = 0

    if (strategy === 'negative') {
      const u = smoothTransitionProgress(seg.midpointFraction, transitionFraction)
      offsetSecondsPerKm = (0.5 - u) * (safeHalfVariation * 2)
    } else if (strategy === 'positive') {
      const u = smoothTransitionProgress(seg.midpointFraction, transitionFraction)
      offsetSecondsPerKm = (u - 0.5) * (safeHalfVariation * 2)
    }

    const rawPaceSecondsPerKm = basePaceSecondsPerKm + offsetSecondsPerKm
    const rawSegmentTime = rawPaceSecondsPerKm * seg.segmentDistanceKm
    rawDurations.push(rawSegmentTime)
    totalRawSeconds += rawSegmentTime
  }

  // Step 3 & 4: Exact normalization so sum(normalizedSegmentTimes) === targetTotalSeconds
  const normalizationFactor = targetTotalSeconds / totalRawSeconds

  let cumulativeTimeSeconds = 0
  const splits: StrategySplitRow[] = segments.map((seg, index) => {
    const normalizedSegmentTime = rawDurations[index] * normalizationFactor
    const normalizedPaceSecondsPerKm =
      normalizedSegmentTime / seg.segmentDistanceKm
    const normalizedPaceSecondsPerUnit =
      normalizedPaceSecondsPerKm * unitDistanceInKm

    cumulativeTimeSeconds += normalizedSegmentTime

    return {
      splitNumber: seg.splitNumber,
      label: seg.label,
      segmentDistance: seg.segmentDistance,
      segmentDistanceKm: seg.segmentDistanceKm,
      cumulativeDistance: seg.cumulativeDistance,
      midpointDistance: seg.midpointDistance,
      paceSecondsPerKm: normalizedPaceSecondsPerKm,
      paceSecondsPerUnit: normalizedPaceSecondsPerUnit,
      splitTimeSeconds: normalizedSegmentTime,
      cumulativeTimeSeconds,
      isPartial: seg.isPartial,
      isFinal: seg.isFinal,
    }
  })

  const meta = STRATEGY_METADATA[strategy]
  const firstSplit = splits[0]
  const finalSplit = splits[splits.length - 1]

  return {
    strategy,
    label: meta.label,
    description: meta.description,
    distanceKm,
    distanceInUnit,
    distanceLabel: distanceLabel ?? `${formatDistance(distanceKm, 3)} km`,
    unit,
    targetTotalSeconds,
    averagePaceSecondsPerKm: basePaceSecondsPerKm,
    averagePaceSecondsPerUnit: basePaceSecondsPerKm * unitDistanceInKm,
    firstSegmentPaceSecondsPerUnit: firstSplit.paceSecondsPerUnit,
    finalSegmentPaceSecondsPerUnit: finalSplit.paceSecondsPerUnit,
    variationSecondsPerKm: strategy === 'even' ? 0 : variationSecondsPerKm,
    transitionPercent,
    normalizationFactor,
    totalSplits: splits.length,
    estimatedFinishSeconds: cumulativeTimeSeconds,
    splits,
  }
}

export function simulateAllRaceStrategies(
  distanceKm: number,
  targetTotalSeconds: number,
  unit: DistanceUnit,
  variationSecondsPerKm: number,
  transitionPercent: number,
  distanceLabel?: string,
): RaceStrategyComparisonResult {
  const unitDistanceInKm = unit === 'km' ? 1 : KM_PER_MILE
  const resolvedLabel = distanceLabel ?? `${formatDistance(distanceKm, 3)} km`

  return {
    distanceKm,
    distanceInUnit: distanceKm / unitDistanceInKm,
    distanceLabel: resolvedLabel,
    unit,
    targetTotalSeconds,
    variationSecondsPerKm,
    transitionPercent,
    strategies: {
      even: simulateSingleStrategy(
        'even',
        distanceKm,
        targetTotalSeconds,
        unit,
        variationSecondsPerKm,
        transitionPercent,
        resolvedLabel,
      ),
      negative: simulateSingleStrategy(
        'negative',
        distanceKm,
        targetTotalSeconds,
        unit,
        variationSecondsPerKm,
        transitionPercent,
        resolvedLabel,
      ),
      positive: simulateSingleStrategy(
        'positive',
        distanceKm,
        targetTotalSeconds,
        unit,
        variationSecondsPerKm,
        transitionPercent,
        resolvedLabel,
      ),
    },
  }
}

export function buildStrategyClipboardText(
  result: StrategySimulationResult,
): string {
  const unitLabel = getUnitLabel(result.unit)
  const lines = [
    `STRARUN | Race Strategy Simulator (${result.label})`,
    `Distance: ${result.distanceLabel} (${formatDistance(result.distanceInUnit, 2)} ${unitLabel})`,
    `Target Finish Time: ${formatDuration(result.targetTotalSeconds, true)}`,
    `Average Pace: ${formatPace(result.averagePaceSecondsPerUnit)} /${unitLabel}`,
    `First Split Pace: ${formatPace(result.firstSegmentPaceSecondsPerUnit)} /${unitLabel}`,
    `Final Split Pace: ${formatPace(result.finalSegmentPaceSecondsPerUnit)} /${unitLabel}`,
    `Pace Variation: ${result.variationSecondsPerKm} sec/km | Transition Point: ${result.transitionPercent}%`,
    '',
    `Split | Distance (${unitLabel}) | Target Pace (/${unitLabel}) | Split Time | Cumulative Time`,
    ...result.splits.map(
      (split) =>
        `${split.label} | ${formatDistanceFixed(split.cumulativeDistance, 2)} ${unitLabel} | ${formatPace(split.paceSecondsPerUnit)} /${unitLabel} | ${formatDuration(split.splitTimeSeconds)} | ${formatDuration(split.cumulativeTimeSeconds, true)}`,
    ),
  ]

  return lines.join('\n')
}

export function buildStrategyCsv(result: StrategySimulationResult): string {
  const unitLabel = getUnitLabel(result.unit)
  const metaRows = [
    `Strategy,"${result.label}"`,
    `Distance,"${result.distanceLabel} (${formatDistance(result.distanceInUnit, 2)} ${unitLabel})"`,
    `Target Finish Time,${formatDuration(result.targetTotalSeconds, true)}`,
    `Average Pace,${formatPace(result.averagePaceSecondsPerUnit)} /${unitLabel}`,
    `Pace Variation,${result.variationSecondsPerKm} sec/km`,
    `Transition Point,${result.transitionPercent}%`,
    '',
  ]

  const header = [
    'Split',
    `Segment Distance (${unitLabel})`,
    `Cumulative Distance (${unitLabel})`,
    `Target Pace (/${unitLabel})`,
    'Split Time',
    'Cumulative Time',
  ].join(',')

  const rows = result.splits.map((split) =>
    [
      `"${split.label}"`,
      formatDistanceFixed(split.segmentDistance, 3),
      formatDistanceFixed(split.cumulativeDistance, 3),
      `${formatPace(split.paceSecondsPerUnit)} /${unitLabel}`,
      formatDuration(split.splitTimeSeconds),
      formatDuration(split.cumulativeTimeSeconds, true),
    ].join(','),
  )

  return [...metaRows, header, ...rows].join('\n')
}
