import type { DistancePresetId } from '../../types/pace'
import { DISTANCE_PRESETS } from '../../utils/paceCalculator'
import { Input } from '../common/Input'

export interface DistanceSelectorProps {
  selectedPreset: DistancePresetId
  customDistanceKm: string
  error?: string
  onSelectPreset: (preset: DistancePresetId) => void
  onCustomDistanceChange: (value: string) => void
}

export function DistanceSelector({
  selectedPreset,
  customDistanceKm,
  error,
  onSelectPreset,
  onCustomDistanceChange,
}: DistanceSelectorProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-1.5">
        <span className="text-caption text-text-secondary">Select Distance</span>
        <div
          role="group"
          aria-label="Race distance presets"
          className="grid grid-cols-2 gap-2"
        >
          {DISTANCE_PRESETS.map((preset) => {
            const isSelected = preset.id === selectedPreset
            const isCustom = preset.id === 'custom'

            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectPreset(preset.id)}
                className={[
                  'min-h-11 px-3 py-2 rounded-md border text-left flex flex-col justify-center transition-colors duration-120 ease-state-change',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface',
                  isCustom ? 'col-span-2' : '',
                  isSelected
                    ? 'bg-primary text-on-primary border-primary'
                    : 'bg-surface-secondary border-border text-text-primary hover:border-primary/50',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <span className="text-label-lg leading-tight">
                  {preset.label}
                </span>
                <span
                  className={[
                    'text-caption tabular-nums mt-0.5',
                    isSelected ? 'text-on-primary/80' : 'text-text-secondary',
                  ].join(' ')}
                >
                  {preset.shortLabel}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {selectedPreset === 'custom' ? (
        <Input
          label="Custom Distance (km)"
          type="number"
          inputMode="decimal"
          step="any"
          min="0"
          placeholder="e.g. 7.5"
          value={customDistanceKm}
          onChange={(event) => onCustomDistanceChange(event.target.value)}
          hint="Enter race distance in kilometers (internal calculation unit)."
          error={error}
          tabular
        />
      ) : error ? (
        <p role="alert" className="text-caption text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
}
