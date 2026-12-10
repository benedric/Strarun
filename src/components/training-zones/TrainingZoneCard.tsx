import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Compass,
  Flame,
  Footprints,
  Moon,
  Zap,
} from 'lucide-react'
import type { DistanceUnit } from '../../types/pace'
import type {
  IntervalPaceFields,
  TrainingZoneId,
  TrainingZoneItem,
} from '../../types/trainingZones'
import { formatPace, getUnitLabel } from '../../utils/timeFormatter'
import { formatPaceRange } from '../../utils/trainingZoneCalculator'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'
import { IntervalPaceInput } from './IntervalPaceInput'
import { WorkoutStructure } from './WorkoutStructure'

export interface TrainingZoneCardProps {
  zone: TrainingZoneItem
  unit: DistanceUnit
  racePaceSecondsPerKm: number
  manualIntervalSecondsPerUnit: number | null
  intervalFields: IntervalPaceFields
  intervalError?: string
  onIntervalFieldChange: (
    field: keyof IntervalPaceFields,
    value: string,
  ) => void
  onApplyOptionalIntervalEstimate: () => void
  onClearIntervalPace: () => void
}

function renderZoneIcon(id: TrainingZoneId) {
  switch (id) {
    case 'recovery':
      return <Moon className="w-4 h-4 text-text-secondary" aria-hidden="true" />
    case 'easy':
      return <Footprints className="w-4 h-4 text-success" aria-hidden="true" />
    case 'aerobic':
      return <Compass className="w-4 h-4 text-text-primary" aria-hidden="true" />
    case 'tempo':
      return <Flame className="w-4 h-4 text-primary" aria-hidden="true" />
    case 'interval':
      return <Zap className="w-4 h-4 text-danger" aria-hidden="true" />
  }
}

export function TrainingZoneCard({
  zone,
  unit,
  racePaceSecondsPerKm,
  manualIntervalSecondsPerUnit,
  intervalFields,
  intervalError,
  onIntervalFieldChange,
  onApplyOptionalIntervalEstimate,
  onClearIntervalPace,
}: TrainingZoneCardProps) {
  const [expanded, setExpanded] = useState(false)
  const unitLabel = getUnitLabel(unit)

  const paceDisplay = zone.paceRange
    ? formatPaceRange(zone.paceRange, unit)
    : manualIntervalSecondsPerUnit !== null
      ? `${formatPace(manualIntervalSecondsPerUnit)} /${unitLabel}`
      : 'Manual input'

  return (
    <Card
      variant={zone.id === 'tempo' ? 'highlighted' : 'default'}
      className="flex flex-col gap-4"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-10 h-10 rounded-md bg-surface-secondary border border-border flex items-center justify-center shrink-0 mt-0.5">
            {renderZoneIcon(zone.id)}
          </span>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={zone.badgeVariant}>{zone.zoneLabel}</Badge>
              <h4 className="text-title-lg text-text-primary">{zone.name}</h4>
              {zone.isManual ? (
                <Badge variant="neutral">User Configured</Badge>
              ) : null}
            </div>
            <p className="text-body-md text-text-secondary">
              {zone.effortDescription}
            </p>
          </div>
        </div>

        <div className="md:text-right shrink-0">
          <span className="block text-caption text-text-secondary">
            {zone.isManual ? 'Configured Pace' : 'Estimated Pace Range'}
          </span>
          <p
            className={[
              'text-title-lg tabular-nums mt-0.5',
              zone.accentClass,
            ].join(' ')}
          >
            {paceDisplay}
          </p>
        </div>
      </div>

      {/* Purpose & Example Session */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-4 border-t border-border">
        <div className="md:col-span-6 flex flex-col gap-1.5">
          <span className="text-caption text-text-secondary">Purpose</span>
          <ul className="list-disc pl-4 space-y-1 text-body-md text-text-primary">
            {zone.purposes.map((purpose) => (
              <li key={purpose}>{purpose}</li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-6 flex flex-col gap-1.5">
          <span className="text-caption text-text-secondary">
            Example Session
          </span>
          <p className="text-body-md text-text-primary">{zone.exampleSession}</p>
        </div>
      </div>

      {/* Manual Interval Input for Zone 5 */}
      {zone.isManual ? (
        <IntervalPaceInput
          unit={unit}
          racePaceSecondsPerKm={racePaceSecondsPerKm}
          fields={intervalFields}
          error={intervalError}
          onFieldChange={onIntervalFieldChange}
          onApplyOptionalEstimate={onApplyOptionalIntervalEstimate}
          onClear={onClearIntervalPace}
        />
      ) : null}

      {/* Expand/Collapse Workout Structure */}
      <div className="pt-2 flex items-center justify-between gap-2">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-md bg-surface-secondary border border-border text-label-md text-text-primary hover:border-primary/50 transition-colors duration-120 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span>
            {expanded ? 'Hide workout structure' : 'View workout structure'}
          </span>
          {expanded ? (
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-4 h-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded ? (
        <WorkoutStructure
          zone={zone}
          unit={unit}
          manualIntervalSecondsPerUnit={manualIntervalSecondsPerUnit}
        />
      ) : null}
    </Card>
  )
}
