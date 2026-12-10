import type {
  RaceStrategyComparisonResult,
  StrategyType,
} from '../../types/raceStrategy'
import { STRATEGY_ORDER } from '../../utils/raceStrategyCalculator'
import {
  formatDuration,
  formatPace,
  getUnitLabel,
} from '../../utils/timeFormatter'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

export interface StrategyComparisonProps {
  comparison: RaceStrategyComparisonResult
  selectedStrategy: StrategyType
  onSelectStrategy: (strategy: StrategyType) => void
}

export function StrategyComparison({
  comparison,
  selectedStrategy,
  onSelectStrategy,
}: StrategyComparisonProps) {
  const unitLabel = getUnitLabel(comparison.unit)

  return (
    <section
      aria-labelledby="strategy-comparison-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          id="strategy-comparison-heading"
          className="text-title-lg text-text-primary"
        >
          Strategy Comparison
        </h3>
        <span className="text-caption text-text-secondary tabular-nums">
          Identical target finish:{' '}
          {formatDuration(comparison.targetTotalSeconds, true)}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        {STRATEGY_ORDER.map((strategyId) => {
          const item = comparison.strategies[strategyId]
          const isSelected = selectedStrategy === strategyId

          return (
            <Card
              key={strategyId}
              variant={isSelected ? 'highlighted' : 'default'}
              className="h-full flex flex-col justify-between gap-5"
            >
              <div className="flex flex-col gap-4">
                <header className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <h4 className="text-title-lg text-text-primary">
                      {item.label}
                    </h4>
                    <p className="text-caption text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                  <Badge variant={isSelected ? 'primary' : 'neutral'}>
                    {isSelected ? 'Selected' : 'Compare'}
                  </Badge>
                </header>

                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-border tabular-nums">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-caption text-text-secondary">
                      Average Pace
                    </span>
                    <span className="text-title-md text-text-primary">
                      {formatPace(item.averagePaceSecondsPerUnit)} /{unitLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 border-l border-border pl-3">
                    <span className="text-caption text-text-secondary">
                      Target Finish
                    </span>
                    <span className="text-title-md text-text-primary">
                      {formatDuration(item.targetTotalSeconds, true)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 pt-2 border-t border-border">
                    <span className="text-caption text-text-secondary">
                      First Split Pace
                    </span>
                    <span
                      className={[
                        'text-title-md',
                        isSelected ? 'text-primary' : 'text-text-primary',
                      ].join(' ')}
                    >
                      {formatPace(item.firstSegmentPaceSecondsPerUnit)} /
                      {unitLabel}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 pt-2 border-t border-l border-border pl-3">
                    <span className="text-caption text-text-secondary">
                      Final Split Pace
                    </span>
                    <span
                      className={[
                        'text-title-md',
                        isSelected ? 'text-primary' : 'text-text-primary',
                      ].join(' ')}
                    >
                      {formatPace(item.finalSegmentPaceSecondsPerUnit)} /
                      {unitLabel}
                    </span>
                  </div>
                </div>
              </div>

              <footer className="pt-3 border-t border-border flex items-center justify-between gap-2">
                <span className="text-caption text-text-secondary tabular-nums">
                  {strategyId === 'even'
                    ? '0 sec/km variation'
                    : `${item.variationSecondsPerKm} sec/km · ${item.transitionPercent}% shift`}
                </span>
                <Button
                  variant={isSelected ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={() => onSelectStrategy(strategyId)}
                >
                  {isSelected ? 'Viewing splits' : `Select ${item.label.split(' ')[0]}`}
                </Button>
              </footer>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
