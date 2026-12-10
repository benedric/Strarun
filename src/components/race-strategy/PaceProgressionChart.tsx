import type {
  RaceStrategyComparisonResult,
  StrategyType,
} from '../../types/raceStrategy'
import {
  STRATEGY_METADATA,
  STRATEGY_ORDER,
} from '../../utils/raceStrategyCalculator'
import {
  formatDistance,
  formatPace,
  getUnitLabel,
} from '../../utils/timeFormatter'
import { Card } from '../common/Card'

export interface PaceProgressionChartProps {
  comparison: RaceStrategyComparisonResult
  selectedStrategy: StrategyType
  onSelectStrategy: (strategy: StrategyType) => void
}

const CHART_WIDTH = 640
const CHART_HEIGHT = 250
const PAD_LEFT = 56
const PAD_RIGHT = 24
const PAD_TOP = 24
const PAD_BOTTOM = 40

const PLOT_WIDTH = CHART_WIDTH - PAD_LEFT - PAD_RIGHT
const PLOT_HEIGHT = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM

function getStrategyStroke(
  strategy: StrategyType,
  isSelected: boolean,
): string {
  if (isSelected) return '#C7F464'
  switch (strategy) {
    case 'even':
      return '#A0A89D'
    case 'negative':
      return '#65D69A'
    case 'positive':
      return '#F5C451'
  }
}

export function PaceProgressionChart({
  comparison,
  selectedStrategy,
  onSelectStrategy,
}: PaceProgressionChartProps) {
  const unitLabel = getUnitLabel(comparison.unit)
  const allPaces = STRATEGY_ORDER.flatMap((id) =>
    comparison.strategies[id].splits.map((split) => split.paceSecondsPerUnit),
  )

  const minPaceRaw = Math.min(...allPaces)
  const maxPaceRaw = Math.max(...allPaces)
  const paceSpread = Math.max(maxPaceRaw - minPaceRaw, 10)
  const pacePadding = paceSpread * 0.22

  // Lower seconds/unit = faster pace -> placed at TOP of the Y-axis
  const yTopPace = Math.max(1, minPaceRaw - pacePadding)
  const yBottomPace = maxPaceRaw + pacePadding
  const yRange = Math.max(yBottomPace - yTopPace, 1)

  const maxDist = Math.max(comparison.distanceInUnit, 0.01)

  const xForDistance = (dist: number) =>
    PAD_LEFT + (dist / maxDist) * PLOT_WIDTH

  const yForPace = (paceSec: number) =>
    PAD_TOP + ((paceSec - yTopPace) / yRange) * PLOT_HEIGHT

  const yTickPaces = [
    yTopPace,
    yTopPace + yRange * 0.5,
    yBottomPace,
  ]

  const xTickValues = [
    0,
    maxDist * 0.25,
    maxDist * 0.5,
    maxDist * 0.75,
    maxDist,
  ]

  const transitionX = xForDistance(
    maxDist * (comparison.transitionPercent / 100),
  )

  // Render unselected strategies first so selected strategy sits cleanly on top
  const drawOrder: StrategyType[] = [
    ...STRATEGY_ORDER.filter((id) => id !== selectedStrategy),
    selectedStrategy,
  ]

  return (
    <Card
      as="section"
      aria-labelledby="pace-chart-heading"
      className="flex flex-col gap-5"
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 id="pace-chart-heading" className="text-title-lg text-text-primary">
            Pace Progression Comparison
          </h3>
          <p className="text-caption text-text-secondary mt-0.5">
            Target pace across race distance (faster pace is higher on the
            chart).
          </p>
        </div>

        <div
          role="group"
          aria-label="Highlight strategy on chart"
          className="flex flex-wrap items-center gap-2"
        >
          {STRATEGY_ORDER.map((id) => {
            const isSelected = id === selectedStrategy
            const color = getStrategyStroke(id, isSelected)
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectStrategy(id)}
                className={[
                  'inline-flex items-center gap-2 min-h-9 px-3 py-1 rounded-md border text-caption transition-colors duration-120 ease-state-change',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                  isSelected
                    ? 'bg-primary/15 border-primary/40 text-primary font-semibold'
                    : 'bg-surface-secondary border-border text-text-secondary hover:text-text-primary',
                ].join(' ')}
              >
                <span
                  aria-hidden="true"
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span>{STRATEGY_METADATA[id].shortLabel}</span>
              </button>
            )
          })}
        </div>
      </header>

      <div className="w-full">
        <svg
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          className="w-full h-auto block"
          role="img"
          aria-label={`Pace progression chart comparing Even Split, Negative Split, and Positive Split over ${formatDistance(comparison.distanceInUnit, 2)} ${unitLabel}. Faster pace is higher.`}
        >
          {/* Horizontal gridlines & Y-axis pace labels */}
          {yTickPaces.map((paceSec, index) => {
            const y = yForPace(paceSec)
            return (
              <g key={index}>
                <line
                  x1={PAD_LEFT}
                  y1={y}
                  x2={CHART_WIDTH - PAD_RIGHT}
                  y2={y}
                  stroke="#303830"
                  strokeDasharray={index === yTickPaces.length - 1 ? undefined : '4 4'}
                />
                <text
                  x={PAD_LEFT - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#A0A89D"
                  fontSize="11"
                  fontFamily="Inter, sans-serif"
                >
                  {formatPace(paceSec)}
                </text>
              </g>
            )
          })}

          {/* Transition Point vertical guide */}
          <line
            x1={transitionX}
            y1={PAD_TOP}
            x2={transitionX}
            y2={CHART_HEIGHT - PAD_BOTTOM}
            stroke="#303830"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <text
            x={transitionX}
            y={PAD_TOP - 8}
            textAnchor="middle"
            fill="#A0A89D"
            fontSize="10"
            fontFamily="Inter, sans-serif"
          >
            Transition {comparison.transitionPercent}%
          </text>

          {/* Strategy polylines */}
          {drawOrder.map((strategyId) => {
            const splits = comparison.strategies[strategyId].splits
            const isSelected = strategyId === selectedStrategy
            const stroke = getStrategyStroke(strategyId, isSelected)

            const points = splits.map((split) => ({
              x: xForDistance(split.midpointDistance),
              y: yForPace(split.paceSecondsPerUnit),
            }))

            const pathData = points
              .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
              .join(' ')

            const firstPt = points[0]
            const lastPt = points[points.length - 1]

            return (
              <g key={strategyId}>
                <path
                  d={pathData}
                  fill="none"
                  stroke={stroke}
                  strokeWidth={isSelected ? 3 : 1.75}
                  strokeDasharray={strategyId === 'even' && !isSelected ? '6 4' : undefined}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity={isSelected ? 1 : 0.72}
                />
                {isSelected && firstPt && lastPt ? (
                  <>
                    <circle
                      cx={firstPt.x}
                      cy={firstPt.y}
                      r={4}
                      fill="#101310"
                      stroke={stroke}
                      strokeWidth={2.5}
                    />
                    <circle
                      cx={lastPt.x}
                      cy={lastPt.y}
                      r={4}
                      fill={stroke}
                    />
                  </>
                ) : null}
              </g>
            )
          })}

          {/* X-axis distance labels */}
          {xTickValues.map((val, idx) => (
            <text
              key={idx}
              x={xForDistance(val)}
              y={CHART_HEIGHT - 14}
              textAnchor={
                idx === 0
                  ? 'start'
                  : idx === xTickValues.length - 1
                    ? 'end'
                    : 'middle'
              }
              fill={idx === xTickValues.length - 1 ? '#F5F7F2' : '#A0A89D'}
              fontSize="11"
              fontFamily="Inter, sans-serif"
            >
              {formatDistance(val, 1)} {unitLabel}
            </text>
          ))}
        </svg>
      </div>

      <footer className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-caption text-text-secondary">
        <span>
          Highlighted:{' '}
          <strong className="text-primary font-semibold">
            {STRATEGY_METADATA[selectedStrategy].label}
          </strong>{' '}
          ({STRATEGY_METADATA[selectedStrategy].description})
        </span>
        <span className="tabular-nums">
          Y-axis: min/{unitLabel} · X-axis: {unitLabel}
        </span>
      </footer>
    </Card>
  )
}
