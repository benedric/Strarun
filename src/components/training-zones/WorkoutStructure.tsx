import { useState } from 'react'
import type { DistanceUnit } from '../../types/pace'
import type { TrainingZoneItem } from '../../types/trainingZones'
import { formatPace, getUnitLabel } from '../../utils/timeFormatter'
import { formatPaceRange } from '../../utils/trainingZoneCalculator'

export interface WorkoutStructureProps {
  zone: TrainingZoneItem
  unit: DistanceUnit
  manualIntervalSecondsPerUnit: number | null
}

export function WorkoutStructure({
  zone,
  unit,
  manualIntervalSecondsPerUnit,
}: WorkoutStructureProps) {
  const [easyDurationMinutes, setEasyDurationMinutes] = useState(40)
  const unitLabel = getUnitLabel(unit)

  const activePaceLabel = zone.paceRange
    ? formatPaceRange(zone.paceRange, unit)
    : manualIntervalSecondsPerUnit !== null
      ? `${formatPace(manualIntervalSecondsPerUnit)} /${unitLabel} (manual)`
      : 'Configured manually above'

  return (
    <div className="pt-4 border-t border-border flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-label-lg text-text-primary">
          Sample Workout Structure
        </span>
        <span className="text-caption text-text-secondary tabular-nums">
          Reference pace: {activePaceLabel}
        </span>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {zone.workoutBlocks.map((block, index) => (
          <li
            key={block.phase}
            className="p-3 rounded-md bg-surface-secondary border border-border flex flex-col gap-1"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-label-md text-primary tabular-nums">
                Step {index + 1}
              </span>
              <span className="text-caption text-text-secondary">
                {block.phase}
              </span>
            </div>
            <p className="text-caption text-text-primary">{block.detail}</p>
          </li>
        ))}
      </ol>

      {zone.id === 'easy' ? (
        <div className="p-3.5 rounded-md bg-surface-secondary border border-border flex flex-col gap-2 max-w-md">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="easy-duration-slider"
              className="text-caption text-text-secondary"
            >
              Suggested Easy Run Duration
            </label>
            <span className="text-label-md text-success tabular-nums">
              {easyDurationMinutes} min
            </span>
          </div>
          <input
            id="easy-duration-slider"
            type="range"
            min={20}
            max={75}
            step={5}
            value={easyDurationMinutes}
            onChange={(event) => setEasyDurationMinutes(Number(event.target.value))}
            className="w-full accent-primary h-2 bg-surface rounded-full"
          />
          <div className="flex justify-between text-caption text-text-secondary tabular-nums">
            <span>20 min</span>
            <span>75 min</span>
          </div>
        </div>
      ) : null}
    </div>
  )
}
