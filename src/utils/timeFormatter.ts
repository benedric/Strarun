import type { DistanceUnit, PaceCalculationResult } from '../types/pace'

export const KM_PER_MILE = 1.609344

function padTwo(value: number): string {
  return String(value).padStart(2, '0')
}

/**
 * Formats pace in seconds per unit as MM:SS (or HH:MM:SS if >= 60 min/unit).
 * Rounds only at display time and carries 60s into the next minute.
 */
export function formatPace(secondsPerUnit: number): string {
  if (!Number.isFinite(secondsPerUnit) || secondsPerUnit < 0) {
    return '00:00'
  }

  const rounded = Math.round(secondsPerUnit)
  const hours = Math.floor(rounded / 3600)
  const minutes = Math.floor((rounded % 3600) / 60)
  const seconds = rounded % 60

  if (hours > 0) {
    return `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`
  }

  return `${padTwo(minutes)}:${padTwo(seconds)}`
}

/**
 * Formats a duration in seconds as HH:MM:SS (or MM:SS when < 1 hour and forceHours is false).
 * Rounds only at display time with safe carry-over.
 */
export function formatDuration(totalSeconds: number, forceHours = false): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return forceHours ? '00:00:00' : '00:00'
  }

  const rounded = Math.round(totalSeconds)
  const hours = Math.floor(rounded / 3600)
  const minutes = Math.floor((rounded % 3600) / 60)
  const seconds = rounded % 60

  if (forceHours || hours > 0) {
    return `${padTwo(hours)}:${padTwo(minutes)}:${padTwo(seconds)}`
  }

  return `${padTwo(minutes)}:${padTwo(seconds)}`
}

/**
 * Formats a distance value cleanly up to maxDecimals without trailing zeros when whole.
 */
export function formatDistance(value: number, maxDecimals = 2): string {
  if (!Number.isFinite(value)) {
    return '0'
  }
  const fixed = value.toFixed(maxDecimals)
  return fixed.replace(/\.?0+$/, '') || '0'
}

export function formatDistanceFixed(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) {
    return '0.00'
  }
  return value.toFixed(decimals)
}

export function getUnitLabel(unit: DistanceUnit): string {
  return unit === 'km' ? 'km' : 'mi'
}

export function buildSummaryClipboardText(
  result: PaceCalculationResult,
): string {
  const unitLabel = getUnitLabel(result.unit)
  const lines = [
    'STRARUN | Race Pace & Split Predictor',
    `Distance: ${result.distanceLabel} (${formatDistance(result.distanceInUnit, 2)} ${unitLabel})`,
    `Target Finish Time: ${formatDuration(result.totalSeconds, true)}`,
    `Average Pace: ${formatPace(result.averagePaceSecondsPerUnit)} /${unitLabel}`,
    `Total Splits: ${result.totalSplits}`,
    `Estimated Finish Time: ${formatDuration(result.estimatedFinishSeconds, true)}`,
    '',
    `Split | Distance (${unitLabel}) | Split Pace (/${unitLabel}) | Split Time | Cumulative Time`,
    ...result.splits.map(
      (split) =>
        `${split.label} | ${formatDistanceFixed(split.cumulativeDistance, 2)} ${unitLabel} | ${formatPace(split.paceSecondsPerUnit)} /${unitLabel} | ${formatDuration(split.splitTimeSeconds)} | ${formatDuration(split.cumulativeTimeSeconds, true)}`,
    ),
  ]

  return lines.join('\n')
}

export function buildSplitsCsv(result: PaceCalculationResult): string {
  const unitLabel = getUnitLabel(result.unit)
  const header = [
    'Split',
    `Segment Distance (${unitLabel})`,
    `Cumulative Distance (${unitLabel})`,
    `Split Pace (/${unitLabel})`,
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

  return [header, ...rows].join('\n')
}
