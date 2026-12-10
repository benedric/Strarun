import type { DistanceUnit } from '../../types/pace'

export interface UnitSelectorProps {
  unit: DistanceUnit
  onChange: (unit: DistanceUnit) => void
}

export function UnitSelector({ unit, onChange }: UnitSelectorProps) {
  return (
    <div
      role="group"
      aria-label="Display unit"
      className="inline-flex items-center gap-1 p-1 rounded-md bg-surface border border-border"
    >
      <button
        type="button"
        aria-pressed={unit === 'km'}
        onClick={() => onChange('km')}
        className={[
          'min-h-9 px-3.5 py-1.5 rounded-sm text-label-md transition-colors duration-120 ease-state-change',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
          unit === 'km'
            ? 'bg-primary text-on-primary font-semibold'
            : 'text-text-secondary hover:text-text-primary',
        ].join(' ')}
      >
        Kilometer (km)
      </button>
      <button
        type="button"
        aria-pressed={unit === 'mi'}
        onClick={() => onChange('mi')}
        className={[
          'min-h-9 px-3.5 py-1.5 rounded-sm text-label-md transition-colors duration-120 ease-state-change',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
          unit === 'mi'
            ? 'bg-primary text-on-primary font-semibold'
            : 'text-text-secondary hover:text-text-primary',
        ].join(' ')}
      >
        Mile (mi)
      </button>
    </div>
  )
}
