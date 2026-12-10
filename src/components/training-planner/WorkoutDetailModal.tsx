import { useEffect, useState, type FormEvent } from 'react'
import { CheckCircle2, Pencil, RotateCcw, Slash, X } from 'lucide-react'
import type {
  ActualWorkoutRecord,
  PlannedWorkout,
  WorkoutStatus,
  WorkoutType,
} from '../../types/trainingPlanner'
import {
  DAYS_OF_WEEK,
  WORKOUT_TYPE_LABELS,
} from '../../utils/trainingPlanGenerator'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Input } from '../common/Input'

export interface WorkoutDetailModalProps {
  workout: PlannedWorkout
  weekNumber: number
  onClose: () => void
  onUpdateWorkout: (updated: PlannedWorkout) => void
}

const ALL_WORKOUT_TYPES: readonly WorkoutType[] = [
  'rest',
  'recovery',
  'easy',
  'long',
  'tempo',
  'interval',
  'race-pace',
  'cross-training',
  'strength',
]

export function WorkoutDetailModal({
  workout,
  weekNumber,
  onClose,
  onUpdateWorkout,
}: WorkoutDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false)

  // Editable workout fields
  const [editTitle, setEditTitle] = useState(workout.title)
  const [editType, setEditType] = useState<WorkoutType>(workout.type)
  const [editDistance, setEditDistance] = useState(
    workout.distanceKm !== null ? String(workout.distanceKm) : '',
  )
  const [editDuration, setEditDuration] = useState(
    workout.durationMinutes !== null ? String(workout.durationMinutes) : '',
  )
  const [editTargetPace, setEditTargetPace] = useState(workout.targetPaceLabel)
  const [editDescription, setEditDescription] = useState(workout.description)

  // Actual workout log fields
  const [actualDistanceKm, setActualDistanceKm] = useState(
    workout.actual?.actualDistanceKm ??
      (workout.distanceKm !== null ? String(workout.distanceKm) : ''),
  )
  const [actualDuration, setActualDuration] = useState(
    workout.actual?.actualDuration ?? '',
  )
  const [actualPace, setActualPace] = useState(
    workout.actual?.actualPace ?? '',
  )
  const [notes, setNotes] = useState(workout.actual?.notes ?? '')

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const dayLabel =
    DAYS_OF_WEEK.find((d) => d.id === workout.dayOfWeek)?.label ??
    workout.dayOfWeek

  const buildActualRecord = (): ActualWorkoutRecord => ({
    actualDistanceKm: actualDistanceKm.trim(),
    actualDuration: actualDuration.trim(),
    actualPace: actualPace.trim(),
    notes: notes.trim(),
  })

  const handleSetStatus = (nextStatus: WorkoutStatus) => {
    onUpdateWorkout({
      ...workout,
      status: nextStatus,
      actual: buildActualRecord(),
    })
  }

  const handleSaveLog = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onUpdateWorkout({
      ...workout,
      status: 'completed',
      actual: buildActualRecord(),
    })
    onClose()
  }

  const handleSaveEdits = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const parsedDist = Number(editDistance.trim())
    const parsedDur = Number(editDuration.trim())

    onUpdateWorkout({
      ...workout,
      title: editTitle.trim() || WORKOUT_TYPE_LABELS[editType],
      type: editType,
      distanceKm:
        editType === 'rest' || editDistance.trim() === '' || !Number.isFinite(parsedDist) || parsedDist <= 0
          ? null
          : parsedDist,
      durationMinutes:
        editType === 'rest' || editDuration.trim() === '' || !Number.isFinite(parsedDur) || parsedDur <= 0
          ? null
          : Math.round(parsedDur),
      targetPaceLabel: editTargetPace.trim() || 'Adjustable effort',
      description: editDescription.trim() || workout.description,
    })
    setIsEditing(false)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="workout-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-surface border border-border rounded-xl p-5 sm:p-6 flex flex-col gap-5"
      >
        {/* Header */}
        <header className="flex items-start justify-between gap-3 pb-4 border-b border-border">
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">
                Week {weekNumber} · {dayLabel}
              </Badge>
              <Badge variant="primary">
                {WORKOUT_TYPE_LABELS[workout.type]}
              </Badge>
              {workout.status === 'completed' ? (
                <Badge variant="success">Completed</Badge>
              ) : workout.status === 'skipped' ? (
                <Badge variant="warning">Skipped</Badge>
              ) : null}
            </div>
            <h3
              id="workout-modal-title"
              className="text-title-lg text-text-primary"
            >
              {workout.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close workout details"
            className="w-10 h-10 rounded-md bg-surface-secondary border border-border flex items-center justify-center text-text-secondary hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </header>

        {isEditing ? (
          <form onSubmit={handleSaveEdits} className="flex flex-col gap-4">
            <Input
              label="Workout Title"
              value={editTitle}
              onChange={(event) => setEditTitle(event.target.value)}
            />

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="edit-workout-type"
                className="text-caption text-text-secondary"
              >
                Training Type
              </label>
              <select
                id="edit-workout-type"
                value={editType}
                onChange={(event) =>
                  setEditType(event.target.value as WorkoutType)
                }
                className="w-full min-h-11 px-3 py-2 rounded-md bg-surface-secondary border border-border text-body-md text-text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                {ALL_WORKOUT_TYPES.map((typeId) => (
                  <option key={typeId} value={typeId}>
                    {WORKOUT_TYPE_LABELS[typeId]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Planned Distance (km)"
                type="number"
                step="any"
                min="0"
                value={editDistance}
                onChange={(event) => setEditDistance(event.target.value)}
                tabular
              />
              <Input
                label="Duration (min, optional)"
                type="number"
                min="0"
                value={editDuration}
                onChange={(event) => setEditDuration(event.target.value)}
                tabular
              />
            </div>

            <Input
              label="Target Pace / Effort"
              value={editTargetPace}
              onChange={(event) => setEditTargetPace(event.target.value)}
            />

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="edit-workout-desc"
                className="text-caption text-text-secondary"
              >
                Workout Description
              </label>
              <textarea
                id="edit-workout-desc"
                rows={3}
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                className="w-full px-3.5 py-2.5 rounded-md bg-surface-secondary border border-border text-body-md text-text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm">
                Save workout changes
              </Button>
            </div>
          </form>
        ) : (
          <>
            {/* Planned Details */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-md bg-surface-secondary border border-border tabular-nums">
              <div>
                <span className="block text-caption text-text-secondary">
                  Distance / Duration
                </span>
                <span className="text-label-lg text-text-primary">
                  {workout.distanceKm !== null
                    ? `${workout.distanceKm} km`
                    : workout.durationMinutes !== null
                      ? `${workout.durationMinutes} min`
                      : 'Rest'}
                </span>
              </div>
              <div>
                <span className="block text-caption text-text-secondary">
                  Target Pace
                </span>
                <span className="text-label-lg text-primary">
                  {workout.targetPaceLabel}
                </span>
              </div>
              <div>
                <span className="block text-caption text-text-secondary">
                  Intensity
                </span>
                <span className="text-label-lg text-text-primary capitalize">
                  {workout.intensity.replace('-', ' ')}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div>
                <span className="text-caption text-text-secondary">
                  Session Description
                </span>
                <p className="text-body-md text-text-primary mt-0.5">
                  {workout.description}
                </p>
              </div>
              <div>
                <span className="text-caption text-text-secondary">
                  Training Purpose
                </span>
                <p className="text-body-md text-text-secondary mt-0.5">
                  {workout.purpose}
                </p>
              </div>
            </div>

            {/* Quick Status Controls */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Pencil className="w-3.5 h-3.5" />}
                onClick={() => setIsEditing(true)}
              >
                Edit workout
              </Button>

              {workout.type !== 'rest' ? (
                <>
                  {workout.status === 'completed' ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                      onClick={() => handleSetStatus('planned')}
                    >
                      Undo completed
                    </Button>
                  ) : null}

                  {workout.status === 'skipped' ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                      onClick={() => handleSetStatus('planned')}
                    >
                      Restore planned
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Slash className="w-3.5 h-3.5" />}
                      onClick={() => handleSetStatus('skipped')}
                    >
                      Skip workout
                    </Button>
                  )}
                </>
              ) : null}
            </div>

            {/* Actual Workout Completion Log */}
            {workout.type !== 'rest' ? (
              <form
                onSubmit={handleSaveLog}
                className="p-4 rounded-md bg-surface-secondary border border-border flex flex-col gap-3"
              >
                <span className="text-label-lg text-text-primary">
                  Log Actual Workout &amp; Notes
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <Input
                    label="Actual Distance (km)"
                    type="number"
                    step="any"
                    min="0"
                    placeholder="e.g. 8.0"
                    value={actualDistanceKm}
                    onChange={(event) =>
                      setActualDistanceKm(event.target.value)
                    }
                    tabular
                  />
                  <Input
                    label="Actual Duration"
                    type="text"
                    placeholder="e.g. 48:20"
                    value={actualDuration}
                    onChange={(event) => setActualDuration(event.target.value)}
                    tabular
                  />
                  <Input
                    label="Actual Pace"
                    type="text"
                    placeholder="e.g. 6:02 /km"
                    value={actualPace}
                    onChange={(event) => setActualPace(event.target.value)}
                    tabular
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="workout-actual-notes"
                    className="text-caption text-text-secondary"
                  >
                    Short Notes
                  </label>
                  <textarea
                    id="workout-actual-notes"
                    rows={2}
                    placeholder="How did the effort feel?"
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    className="w-full px-3.5 py-2 rounded-md bg-surface border border-border text-body-md text-text-primary placeholder:text-text-secondary/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                <div className="flex justify-end pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    leftIcon={<CheckCircle2 className="w-4 h-4" />}
                  >
                    {workout.status === 'completed'
                      ? 'Save Workout Log'
                      : 'Mark as Completed'}
                  </Button>
                </div>
              </form>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
