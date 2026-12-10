import { describe, expect, it } from 'vitest'
import {
  buildStrategyClipboardText,
  buildStrategyCsv,
  simulateAllRaceStrategies,
  validateStrategyInputs,
} from './raceStrategyCalculator'
import { formatDuration, formatPace } from './timeFormatter'

describe('raceStrategyCalculator', () => {
  it('normalizes Even, Negative, and Positive splits to exact same target finish time across distances', () => {
    const scenarios = [
      { km: 5, sec: 30 * 60, expected: '00:30:00' },
      { km: 10, sec: 50 * 60, expected: '00:50:00' },
      { km: 21.1, sec: 1 * 3600 + 58 * 60, expected: '01:58:00' },
      { km: 42.195, sec: 4 * 3600, expected: '04:00:00' },
    ]

    for (const s of scenarios) {
      const comp = simulateAllRaceStrategies(s.km, s.sec, 'km', 20, 50)
      for (const id of ['even', 'negative', 'positive'] as const) {
        const result = comp.strategies[id]
        expect(result.estimatedFinishSeconds).toBeCloseTo(s.sec, 4)
        expect(formatDuration(result.estimatedFinishSeconds, true)).toBe(s.expected)
      }
    }
  })

  it('keeps Negative Split monotonically faster and Positive Split monotonically slower', () => {
    const comp = simulateAllRaceStrategies(10, 50 * 60, 'km', 20, 50)
    const neg = comp.strategies.negative
    const pos = comp.strategies.positive
    const even = comp.strategies.even

    expect(neg.firstSegmentPaceSecondsPerUnit).toBeGreaterThan(neg.finalSegmentPaceSecondsPerUnit)
    expect(pos.firstSegmentPaceSecondsPerUnit).toBeLessThan(pos.finalSegmentPaceSecondsPerUnit)
    expect(formatPace(even.firstSegmentPaceSecondsPerUnit)).toBe('05:00')
    expect(formatPace(even.finalSegmentPaceSecondsPerUnit)).toBe('05:00')

    for (let i = 1; i < neg.splits.length; i++) {
      expect(neg.splits[i].paceSecondsPerKm).toBeLessThan(neg.splits[i - 1].paceSecondsPerKm)
      expect(pos.splits[i].paceSecondsPerKm).toBeGreaterThan(pos.splits[i - 1].paceSecondsPerKm)
    }
  })

  it('handles Mile mode with partial final split and preserves exact total time', () => {
    const totalSec = 1 * 3600 + 58 * 60
    const comp = simulateAllRaceStrategies(21.1, totalSec, 'mi', 20, 50)
    expect(comp.distanceInUnit).toBeCloseTo(13.111, 2)
    expect(comp.strategies.negative.totalSplits).toBe(14)
    expect(comp.strategies.negative.splits[13].isPartial).toBe(true)
    expect(formatDuration(comp.strategies.negative.estimatedFinishSeconds, true)).toBe('01:58:00')
  })

  it('enforces variation [5..60] and transition [30..70] boundaries', () => {
    const validTime = { hours: '0', minutes: '45', seconds: '0' }
    expect(validateStrategyInputs('10k', '', validTime, 5, 30).isValid).toBe(true)
    expect(validateStrategyInputs('10k', '', validTime, 60, 70).isValid).toBe(true)
    expect(validateStrategyInputs('10k', '', validTime, 4, 50).isValid).toBe(false)
    expect(validateStrategyInputs('10k', '', validTime, 61, 50).isValid).toBe(false)
    expect(validateStrategyInputs('10k', '', validTime, 20, 29).isValid).toBe(false)
    expect(validateStrategyInputs('10k', '', validTime, 20, 71).isValid).toBe(false)
  })

  it('exports strategy metadata and splits for clipboard and CSV', () => {
    const comp = simulateAllRaceStrategies(10, 50 * 60, 'km', 20, 50)
    expect(buildStrategyClipboardText(comp.strategies.negative)).toContain('Negative Split')
    expect(buildStrategyCsv(comp.strategies.negative)).toContain('Strategy,"Negative Split"')
  })
})
