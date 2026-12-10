import { describe, expect, it } from 'vitest'
import { formatPace, KM_PER_MILE } from './timeFormatter'
import {
  buildTrainingZonesClipboardText,
  buildTrainingZonesCsv,
  calculateTrainingZones,
  convertPaceFromUnitToKm,
  convertPaceToUnit,
  formatPaceRange,
  validateIntervalPaceFields,
} from './trainingZoneCalculator'

describe('trainingZoneCalculator', () => {
  it('computes exact zone offsets for 5K in 30:00 (06:00/km)', () => {
    const res = calculateTrainingZones(5, 30 * 60, 'km', '5K (5 km)', null)
    const byId = (id: string) => res.zones.find((z) => z.id === id)!

    expect(formatPace(res.racePaceSecondsPerUnit)).toBe('06:00')
    expect(formatPaceRange(byId('recovery').paceRange!, 'km')).toBe('06:45 /km - 07:00 /km')
    expect(formatPaceRange(byId('easy').paceRange!, 'km')).toBe('06:45 /km - 07:00 /km')
    expect(formatPaceRange(byId('aerobic').paceRange!, 'km')).toBe('06:25 /km - 06:40 /km')
    expect(formatPaceRange(byId('tempo').paceRange!, 'km')).toBe('05:55 /km - 06:05 /km')
    expect(byId('interval').isManual).toBe(true)
    expect(byId('interval').paceRange).toBeNull()
  })

  it('converts paces accurately between km and mi without rounding drift', () => {
    const resMi = calculateTrainingZones(5, 30 * 60, 'mi', '5K (5 km)', 285)
    expect(resMi.racePaceSecondsPerUnit).toBeCloseTo(360 * KM_PER_MILE, 5)
    expect(formatPace(resMi.racePaceSecondsPerUnit)).toBe('09:39')
    expect(formatPace(resMi.manualIntervalSecondsPerUnit!)).toBe('07:39')
    expect(convertPaceFromUnitToKm(convertPaceToUnit(285, 'mi'), 'mi')).toBeCloseTo(285, 8)
  })

  it('validates manual interval pace inputs', () => {
    expect(validateIntervalPaceFields({ minutes: '4', seconds: '45' }).isValid).toBe(true)
    expect(validateIntervalPaceFields({ minutes: '', seconds: '' }).isEmpty).toBe(true)
    expect(validateIntervalPaceFields({ minutes: '4', seconds: '60' }).isValid).toBe(false)
    expect(validateIntervalPaceFields({ minutes: '0', seconds: '0' }).isValid).toBe(false)
    expect(validateIntervalPaceFields({ minutes: '-1', seconds: '20' }).isValid).toBe(false)
  })

  it('exports estimated training pace guidance in clipboard text and CSV', () => {
    const res = calculateTrainingZones(10, 50 * 60, 'km', '10K (10 km)', 280)
    expect(buildTrainingZonesClipboardText(res)).toContain('Estimated Training Pace Guidance')
    expect(buildTrainingZonesCsv(res)).toContain('"Zone 4","Tempo Run","04:55 /km - 05:05 /km"')
  })
})
