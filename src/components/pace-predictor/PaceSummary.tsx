import { Calculator } from 'lucide-react'
import type { PaceCalculationResult } from '../../types/pace'
import {
  formatDistance,
  formatDuration,
  formatPace,
  getUnitLabel,
} from '../../utils/timeFormatter'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

export interface PaceSummaryProps {
  result: PaceCalculationResult | null
  onLoadExample: () => void
}

export function PaceSummary({ result, onLoadExample }: PaceSummaryProps) {
  if (!result) {
    return (
      <Card className="h-full flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-3">
          <div className="w-10 h-10 rounded-md bg-surface-secondary border border-border text-primary flex items-center justify-center">
            <Calculator className="w-5 h-5" aria-hidden="true" />
          </div>
          <h3 className="text-title-lg text-text-primary">Required Pace</h3>
          <p className="text-body-md text-text-secondary max-w-md">
            Select a race distance and enter your target finish time, then click{' '}
            <span className="text-text-primary font-medium">Calculate pace</span>{' '}
            to generate your required average pace and full split table.
          </p>
        </div>

        <div className="p-4 rounded-md bg-surface-secondary border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="text-label-lg text-text-primary">
              Try a sample Half Marathon target
            </span>
            <span className="text-caption text-text-secondary tabular-nums">
              21.1 km · 01:58:00 (~5:36 /km)
            </span>
          </div>
          <Button variant="secondary" size="sm" onClick={onLoadExample}>
            Load example
          </Button>
        </div>
      </Card>
    )
  }

  const unitLabel = getUnitLabel(result.unit)
  const hasPartialFinal = result.splits.some((split) => split.isPartial)

  return (
    <Card className="h-full flex flex-col justify-between gap-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-title-lg text-text-primary">Required Pace</h3>
          <p className="text-caption text-text-secondary tabular-nums mt-0.5">
            {result.distanceLabel} · Target{' '}
            {formatDuration(result.totalSeconds, true)}
          </p>
        </div>
        <Badge variant="primary" role="status">
          {result.unit === 'km' ? 'KM SPLITS' : 'MILE SPLITS'}
        </Badge>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4 border-y border-border">
        <div className="flex flex-col gap-1">
          <span className="text-caption text-text-secondary">
            Average Pace (per {unitLabel})
          </span>
          <p className="text-display-lg-mobile lg:text-display-lg text-primary tabular-nums">
            {formatPace(result.averagePaceSecondsPerUnit)}{' '}
            <span className="text-title-md text-text-secondary font-normal">
              /{unitLabel}
            </span>
          </p>
        </div>

        <div className="flex flex-col gap-1 sm:border-l sm:border-border sm:pl-6">
          <span className="text-caption text-text-secondary">
            Estimated Finish Time
          </span>
          <p className="text-display-lg-mobile lg:text-display-lg text-text-primary tabular-nums">
            {formatDuration(result.estimatedFinishSeconds, true)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 tabular-nums">
        <div className="p-3.5 rounded-md bg-surface-secondary border border-border">
          <span className="block text-caption text-text-secondary">
            Selected Distance
          </span>
          <p className="text-title-md text-text-primary mt-0.5">
            {formatDistance(result.distanceInUnit, 2)} {unitLabel}
          </p>
          <span className="block text-caption text-text-secondary mt-0.5">
            {result.unit === 'mi'
              ? `${formatDistance(result.distanceKm, 3)} km internal`
              : `${result.averageSpeedKmh.toFixed(2)} km/h avg`}
          </span>
        </div>

        <div className="p-3.5 rounded-md bg-surface-secondary border border-border">
          <span className="block text-caption text-text-secondary">
            Target Finish Time
          </span>
          <p className="text-title-md text-text-primary mt-0.5">
            {formatDuration(result.totalSeconds, true)}
          </p>
          <span className="block text-caption text-text-secondary mt-0.5">
            Even-paced target
          </span>
        </div>

        <div className="p-3.5 rounded-md bg-surface-secondary border border-border">
          <span className="block text-caption text-text-secondary">
            Total Splits
          </span>
          <p className="text-title-md text-text-primary mt-0.5">
            {result.totalSplits} {result.totalSplits === 1 ? 'split' : 'splits'}
          </p>
          <span className="block text-caption text-text-secondary mt-0.5">
            {hasPartialFinal ? 'Includes partial final split' : `Full ${unitLabel} splits`}
          </span>
        </div>
      </div>
    </Card>
  )
}
