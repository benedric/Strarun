import type { FormEvent } from 'react'
import { HeartPulse, RotateCcw } from 'lucide-react'
import type {
  DistancePresetId,
  PaceValidationErrors,
  TargetTimeFields,
} from '../../types/pace'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { DistanceSelector } from '../pace-predictor/DistanceSelector'
import { TargetTimeInput } from '../pace-predictor/TargetTimeInput'

export interface RacePerformanceInputProps {
  selectedPreset: DistancePresetId
  customDistanceKm: string
  timeFields: TargetTimeFields
  errors: PaceValidationErrors
  onSelectPreset: (preset: DistancePresetId) => void
  onCustomDistanceChange: (value: string) => void
  onTimeFieldChange: (field: keyof TargetTimeFields, value: string) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onReset: () => void
  onLoadExample: () => void
}

export function RacePerformanceInput({
  selectedPreset,
  customDistanceKm,
  timeFields,
  errors,
  onSelectPreset,
  onCustomDistanceChange,
  onTimeFieldChange,
  onSubmit,
  onReset,
  onLoadExample,
}: RacePerformanceInputProps) {
  return (
    <Card as="section" aria-labelledby="race-performance-heading">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3
              id="race-performance-heading"
              className="text-title-lg text-text-primary"
            >
              Reference Race Performance
            </h3>
            <p className="text-caption text-text-secondary mt-0.5">
              Enter your target race distance and finish time to estimate
              training pace guidance.
            </p>
          </div>
          <button
            type="button"
            onClick={onLoadExample}
            className="text-caption text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            Use example (Half Marathon · 01:58:00)
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6">
            <DistanceSelector
              selectedPreset={selectedPreset}
              customDistanceKm={customDistanceKm}
              error={errors.distance}
              onSelectPreset={onSelectPreset}
              onCustomDistanceChange={onCustomDistanceChange}
            />
          </div>

          <div className="lg:col-span-6">
            <TargetTimeInput
              value={timeFields}
              errors={{
                hours: errors.hours,
                minutes: errors.minutes,
                seconds: errors.seconds,
                time: errors.time,
              }}
              onChange={onTimeFieldChange}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
          <p className="text-caption text-text-secondary">
            Outputs are estimated training pace guidance, not a medical or
            physiological prescription.
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="md"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={onReset}
            >
              Reset
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              leftIcon={<HeartPulse className="w-4 h-4" />}
            >
              Generate zones
            </Button>
          </div>
        </div>
      </form>
    </Card>
  )
}
