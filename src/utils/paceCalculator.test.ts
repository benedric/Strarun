import { describe, expect, it } from 'vitest'
import {
  calculateRacePaceAndSplits,
  validatePaceInputs,
} from './paceCalculator'
import {
  buildSplitsCsv,
  buildSummaryClipboardText,
  formatDuration,
  formatPace,
} from './timeFormatter'

describe('paceCalculator & timeFormatter', () => {
  it('calculates 5K in 30:00 as 06:00/km with 5 full splits', () => {
    const res = calculateRacePaceAndSplits(5, 30 * 60, 'km', '5K (5 km)')
    expect(formatPace(res.averagePaceSecondsPerUnit)).toBe('06:00')
    expect(res.totalSplits).toBe(5)
    expect(res.splits[4].isPartial).toBe(false)
    expect(formatDuration(res.estimatedFinishSeconds, true)).toBe('00:30:00')
  })

  it('calculates 10K in 50:00 as 05:00/km', () => {
    const res = calculateRacePaceAndSplits(10, 50 * 60, 'km', '10K (10 km)')
    expect(formatPace(res.averagePaceSecondsPerUnit)).toBe('05:00')
    expect(res.totalSplits).toBe(10)
    expect(formatDuration(res.estimatedFinishSeconds, true)).toBe('00:50:00')
  })

  it('calculates Half Marathon 21.1K in 01:58:00 with proportional partial final split', () => {
    const totalSeconds = 1 * 3600 + 58 * 60
    const res = calculateRacePaceAndSplits(21.1, totalSeconds, 'km', 'Half Marathon (21.1 km)')
    expect(res.averagePaceSecondsPerKm).toBeCloseTo(335.545, 2)
    expect(formatPace(res.averagePaceSecondsPerUnit)).toBe('05:36')
    expect(res.totalSplits).toBe(22)
    expect(res.splits[21].isPartial).toBe(true)
    expect(res.splits[21].segmentDistanceKm).toBeCloseTo(0.1, 5)
    expect(Math.abs(res.estimatedFinishSeconds - totalSeconds)).toBeLessThanOrEqual(1)
    expect(formatDuration(res.estimatedFinishSeconds, true)).toBe('01:58:00')
  })

  it('calculates Full Marathon 42.195K in 04:00:00 with 0.195 km final split', () => {
    const totalSeconds = 4 * 3600
    const res = calculateRacePaceAndSplits(42.195, totalSeconds, 'km', 'Full Marathon (42.195 km)')
    expect(res.averagePaceSecondsPerKm).toBeCloseTo(341.273, 2)
    expect(formatPace(res.averagePaceSecondsPerUnit)).toBe('05:41')
    expect(res.totalSplits).toBe(43)
    expect(res.splits[42].isPartial).toBe(true)
    expect(res.splits[42].segmentDistanceKm).toBeCloseTo(0.195, 5)
    expect(formatDuration(res.estimatedFinishSeconds, true)).toBe('04:00:00')
  })

  it('calculates custom distance 7.5K in 45:00 as 06:00/km with 0.5 km final split', () => {
    const val = validatePaceInputs('custom', '7.5', {
      hours: '0',
      minutes: '45',
      seconds: '0',
    })
    expect(val.isValid).toBe(true)
    const res = calculateRacePaceAndSplits(val.distanceKm!, val.totalSeconds!, 'km', val.distanceLabel)
    expect(formatPace(res.averagePaceSecondsPerUnit)).toBe('06:00')
    expect(res.totalSplits).toBe(8)
    expect(res.splits[7].isPartial).toBe(true)
    expect(formatDuration(res.splits[7].splitTimeSeconds)).toBe('03:00')
    expect(formatDuration(res.estimatedFinishSeconds, true)).toBe('00:45:00')
  })

  it('converts 21.1K in 01:58:00 to miles preserving exact total finish time', () => {
    const totalSeconds = 1 * 3600 + 58 * 60
    const res = calculateRacePaceAndSplits(21.1, totalSeconds, 'mi', 'Half Marathon (21.1 km)')
    expect(res.distanceInUnit).toBeCloseTo(13.111, 2)
    expect(res.totalSplits).toBe(14)
    expect(res.splits[13].isPartial).toBe(true)
    expect(formatDuration(res.estimatedFinishSeconds, true)).toBe('01:58:00')
  })

  it('validates invalid distance and time inputs', () => {
    expect(validatePaceInputs('custom', '', { hours: '0', minutes: '30', seconds: '0' }).isValid).toBe(false)
    expect(validatePaceInputs('custom', '0', { hours: '0', minutes: '30', seconds: '0' }).isValid).toBe(false)
    expect(validatePaceInputs('custom', '-5', { hours: '0', minutes: '30', seconds: '0' }).isValid).toBe(false)
    expect(validatePaceInputs('5k', '', { hours: '', minutes: '', seconds: '' }).isValid).toBe(false)
    expect(validatePaceInputs('5k', '', { hours: '0', minutes: '0', seconds: '0' }).isValid).toBe(false)
    expect(validatePaceInputs('5k', '', { hours: '0', minutes: '60', seconds: '0' }).isValid).toBe(false)
    expect(validatePaceInputs('5k', '', { hours: '0', minutes: '20', seconds: '61' }).isValid).toBe(false)
    expect(validatePaceInputs('5k', '', { hours: '-1', minutes: '20', seconds: '0' }).isValid).toBe(false)
  })

  it('builds readable clipboard summary and CSV export', () => {
    const res = calculateRacePaceAndSplits(5, 30 * 60, 'km', '5K (5 km)')
    const summary = buildSummaryClipboardText(res)
    const csv = buildSplitsCsv(res)
    expect(summary).toContain('Average Pace: 06:00 /km')
    expect(csv.split('\n')).toHaveLength(6)
  })
})
