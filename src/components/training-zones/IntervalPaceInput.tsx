import type { DistanceUnit } from '../../types/pace'
import type { IntervalPaceFields } from '../../types/trainingZones'
import {
  formatPace,
  getUnitLabel,
} from '../../utils/timeFormatter'
import {
  convertPaceToUnit,
  getOptionalIntervalEstimateSecondsPerKm,
} from '../../utils/trainingZoneCalculator'
import { Button } from '../common/Button'
import { Input } from '../common/Input'

export interface IntervalPaceInputProps {
  unit: DistanceUnit
  racePaceSecondsPerKm: number
  fields: IntervalPaceFields
  error?: string
  onFieldChange: (field: keyof IntervalPaceFields, value: string) => void
  onApplyOptionalEstimate: () => void
  onClear: () => void
}

export function IntervalPaceInput({
  unit,
  racePaceSecondsPerKm,
  fields,
  error,
  onFieldChange,
  onApplyOptionalEstimate,
  onClear,
}: IntervalPaceInputProps) {
  const unitLabel = getUnitLabel(unit)
  const optionalEstimateSecPerUnit = convertPaceToUnit(
    getOptionalIntervalEstimateSecondsPerKm(racePaceSecondsPerKm),
    unit,
  )

  return (
    <div className="p-4 rounded-md bg-surface-secondary border border-border flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-label-lg text-text-primary">
          Manual Interval Pace Configuration (per {unitLabel})
        </span>
        <p className="text-caption text-text-secondary">
          Interval pace depends on running experience, fitness, workout
          duration, recovery, and recent performance. Enter your own pace below
          instead of using a universal prescription.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-w-xs">
        <Input
          label={`Minutes (/${unitLabel})`}
          type="text"
          inputMode="numeric"
          placeholder="04"
          value={fields.minutes}
          onChange={(event) => onFieldChange('minutes', event.target.value)}
          tabular
        />
        <Input
          label="Seconds (0-59)"
          type="text"
          inputMode="numeric"
          placeholder="45"
          value={fields.seconds}
          onChange={(event) => onFieldChange('seconds', event.target.value)}
          tabular
        />
      </div>

      {error ? (
        <p role="alert" className="text-caption text-danger">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onApplyOptionalEstimate}
        >
          Fill optional starting estimate (~{formatPace(optionalEstimateSecPerUnit)} /{unitLabel})
        </Button>
        {fields.minutes.trim() !== '' || fields.seconds.trim() !== '' ? (
          <Button type="button" variant="ghost" size="sm" onClick={onClear}>
            Clear
          </Button>
        ) : null}
      </div>
    </div>
  )
}
