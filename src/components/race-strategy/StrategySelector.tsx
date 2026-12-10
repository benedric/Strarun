import type { StrategyType } from '../../types/raceStrategy'
import {
  STRATEGY_METADATA,
  STRATEGY_ORDER,
} from '../../utils/raceStrategyCalculator'

export interface StrategySelectorProps {
  selectedStrategy: StrategyType
  onSelect: (strategy: StrategyType) => void
}

export function StrategySelector({
  selectedStrategy,
  onSelect,
}: StrategySelectorProps) {
  return (
    <div
      role="tablist"
      aria-label="Pacing strategy"
      className="inline-flex flex-wrap items-center gap-1 p-1 rounded-md bg-surface border border-border"
    >
      {STRATEGY_ORDER.map((strategyId) => {
        const meta = STRATEGY_METADATA[strategyId]
        const isSelected = selectedStrategy === strategyId

        return (
          <button
            key={strategyId}
            role="tab"
            type="button"
            aria-selected={isSelected}
            onClick={() => onSelect(strategyId)}
            className={[
              'min-h-10 px-3.5 py-1.5 rounded-sm text-label-md sm:text-label-lg transition-colors duration-120 ease-state-change',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
              isSelected
                ? 'bg-primary text-on-primary font-semibold'
                : 'text-text-secondary hover:text-text-primary',
            ].join(' ')}
          >
            {meta.label}
          </button>
        )
      })}
    </div>
  )
}
