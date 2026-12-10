import type { FormEvent } from 'react'
import { Play, RotateCcw } from 'lucide-react'
import type { DistancePresetId, TargetTimeFields } from '../../types/pace'
import type { StrategyConfigValidationErrors } from '../../types/raceStrategy'
import {
  MAX_TRANSITION_PERCENT,
  MAX_VARIATION_SEC_PER_KM,
  MIN_TRANSITION_PERCENT,
  MIN_VARIATION_SEC_PER_KM,
} from '../../utils/raceStrategyCalculator'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { DistanceSelector } from '../pace-predictor/DistanceSelector'
import { TargetTimeInput } from '../pace-predictor/TargetTimeInput'

export interface StrategyConfigurationProps {
  selectedPreset: DistancePresetId
  customDistanceKm: string
  timeFields: TargetTimeFields
  variationSecondsPerKm: number
  transitionPercent: number
  errors: StrategyConfigValidationErrors
  onSelectPreset: (preset: DistancePresetId) => void
  onCustomDistanceChange: (value: string) => void
  onTimeFieldChange: (field: keyof TargetTimeFields, value: string) => void
  onVariationChange: (value: number) => void
  onTransitionChange: (value: number) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onReset: () => void
  onLoadExample: () => void
}

export function StrategyConfiguration({
  selectedPreset,
  customDistanceKm,
  timeFields,
  variationSecondsPerKm,
  transitionPercent,
  errors,
  onSelectPreset,
  onCustomDistanceChange,
  onTimeFieldChange,
  onVariationChange,
  onTransitionChange,
  onSubmit,
  onReset,
  onLoadExample,
}: StrategyConfigurationProps) {
  return (
    <Card as="section" aria-labelledby="strategy-config-heading">
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3
              id="strategy-config-heading"
              className="text-title-lg text-text-primary"
            >
              Race Parameters
            </h3>
            <p className="text-caption text-text-secondary mt-0.5">
              Configure race distance, target finish time, pacing variation, and
              transition point.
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
          {/* Distance */}
          <div className="lg:col-span-5">
            <DistanceSelector
              selectedPreset={selectedPreset}
              customDistanceKm={customDistanceKm}
              error={errors.distance}
              onSelectPreset={onSelectPreset}
              onCustomDistanceChange={onCustomDistanceChange}
            />
          </div>

          {/* Target Finish Time */}
          <div className="lg:col-span-4">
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

          {/* Variation & Transition Controls */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="pace-variation-range"
                  className="text-caption text-text-secondary"
                >
                  Pace Variation
                </label>
                <span className="text-label-md text-primary tabular-nums">
                  {variationSecondsPerKm} sec/km
                </span>
              </div>
              <input
                id="pace-variation-range"
                type="range"
                min={MIN_VARIATION_SEC_PER_KM}
                max={MAX_VARIATION_SEC_PER_KM}
                step={1}
                value={variationSecondsPerKm}
                onChange={(event) =>
                  onVariationChange(Number(event.target.value))
                }
                className="w-full accent-primary h-2 bg-surface-secondary rounded-full"
              />
              <div className="flex justify-between text-caption text-text-secondary tabular-nums">
                <span>{MIN_VARIATION_SEC_PER_KM}s</span>
                <span>{MAX_VARIATION_SEC_PER_KM}s</span>
              </div>
              {errors.variation ? (
                <p role="alert" className="text-caption text-danger">
                  {errors.variation}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="transition-point-range"
                  className="text-caption text-text-secondary"
                >
                  Transition Point
                </label>
                <span className="text-label-md text-primary tabular-nums">
                  {transitionPercent}%
                </span>
              </div>
              <input
                id="transition-point-range"
                type="range"
                min={MIN_TRANSITION_PERCENT}
                max={MAX_TRANSITION_PERCENT}
                step={5}
                value={transitionPercent}
                onChange={(event) =>
                  onTransitionChange(Number(event.target.value))
                }
                className="w-full accent-primary h-2 bg-surface-secondary rounded-full"
              />
              <div className="flex justify-between text-caption text-text-secondary tabular-nums">
                <span>{MIN_TRANSITION_PERCENT}%</span>
                <span>{MAX_TRANSITION_PERCENT}%</span>
              </div>
              {errors.transition ? (
                <p role="alert" className="text-caption text-danger">
                  {errors.transition}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
          <p className="text-caption text-text-secondary">
            All three strategies are normalized to finish at your exact target
            time. Pacing distribution model only.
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
              leftIcon={<Play className="w-4 h-4" />}
            >
              Simulate
            </Button>
          </div>
        </div>
      </form>
    </Card>
  )
}
