import { CheckCircle2, ChevronLeft, ChevronRight, Circle, Slash } from 'lucide-react'
import type {
  PlannedWorkout,
  TrainingWeek,
  WorkoutType,
} from '../../types/trainingPlanner'
import {
  DAYS_OF_WEEK,
  WORKOUT_TYPE_LABELS,
} from '../../utils/trainingPlanGenerator'
import { Badge, type BadgeVariant } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

export interface WeeklyCalendarProps {
  week: TrainingWeek
  totalWeeks: number
  onPrevWeek: () => void
  onNextWeek: () => void
  onOpenWorkout: (workout: PlannedWorkout) => void
  onQuickToggleComplete: (workoutId: string) => void
}

function getWorkoutTypeBadgeVariant(type: WorkoutType): BadgeVariant {
  switch (type) {
    case 'easy':
    case 'recovery':
      return 'success'
    case 'long':
      return 'primary'
    case 'tempo':
    case 'race-pace':
      return 'warning'
    case 'interval':
      return 'danger'
    default:
      return 'neutral'
  }
}

function getStatusBadge(workout: PlannedWorkout) {
  if (workout.type === 'rest') {
    return <Badge variant="neutral">Rest</Badge>
  }
  switch (workout.status) {
    case 'completed':
      return <Badge variant="success">Completed</Badge>
    case 'skipped':
      return <Badge variant="warning">Skipped</Badge>
    default:
      return <Badge variant="neutral">Planned</Badge>
  }
}

export function WeeklyCalendar({
  week,
  totalWeeks,
  onPrevWeek,
  onNextWeek,
  onOpenWorkout,
  onQuickToggleComplete,
}: WeeklyCalendarProps) {
  const completedDistanceKm = Number(
    week.workouts
      .reduce((sum, w) => {
        if (w.status !== 'completed') return sum
        const actualNum = w.actual?.actualDistanceKm
          ? Number(w.actual.actualDistanceKm)
          : Number.NaN
        if (Number.isFinite(actualNum) && actualNum > 0) {
          return sum + actualNum
        }
        return sum + (w.distanceKm ?? 0)
      }, 0)
      .toFixed(1),
  )

  return (
    <section aria-labelledby="weekly-calendar-heading" className="flex flex-col gap-5">
      {/* Week Header & Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 id="weekly-calendar-heading" className="text-title-lg text-text-primary">
              Week {week.weekNumber} Schedule
            </h3>
            <Badge variant="primary">{week.phaseLabel}</Badge>
            {week.isRecoveryWeek ? (
              <Badge variant="success">Recovery Week</Badge>
            ) : null}
          </div>
          <p className="text-caption text-text-secondary">
            Click any day to view details, log actuals, edit, or mark completed.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            aria-label="Previous week"
            disabled={week.weekNumber <= 1}
            onClick={onPrevWeek}
            leftIcon={<ChevronLeft className="w-4 h-4" />}
          >
            Previous
          </Button>
          <span className="px-3 py-1.5 rounded-md bg-surface border border-border text-label-md text-text-primary tabular-nums">
            {week.weekNumber} / {totalWeeks}
          </span>
          <Button
            variant="secondary"
            size="sm"
            aria-label="Next week"
            disabled={week.weekNumber >= totalWeeks}
            onClick={onNextWeek}
            rightIcon={<ChevronRight className="w-4 h-4" />}
          >
            Next
          </Button>
        </div>
      </div>

      {/* Weekly Overview Bar */}
      <Card
        padding="sm"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums"
      >
        <div className="flex flex-col gap-0.5">
          <span className="text-caption text-text-secondary">
            Planned Distance
          </span>
          <span className="text-headline-md text-text-primary">
            {week.plannedDistanceKm.toFixed(1)} km
          </span>
        </div>
        <div className="flex flex-col gap-0.5 lg:border-l lg:border-border lg:pl-4">
          <span className="text-caption text-text-secondary">
            Completed Distance
          </span>
          <span className="text-headline-md text-primary">
            {completedDistanceKm.toFixed(1)} km
          </span>
        </div>
        <div className="flex flex-col gap-0.5 lg:border-l lg:border-border lg:pl-4">
          <span className="text-caption text-text-secondary">
            Training Sessions
          </span>
          <span className="text-headline-md text-text-primary">
            {week.trainingSessionCount}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 lg:border-l lg:border-border lg:pl-4">
          <span className="text-caption text-text-secondary">Rest Days</span>
          <span className="text-headline-md text-text-secondary">
            {week.restDayCount}
          </span>
        </div>
      </Card>

      {/* 7-Day Workout List */}
      <Card padding="none" className="divide-y divide-border overflow-hidden">
        {week.workouts.map((workout) => {
          const dayMeta =
            DAYS_OF_WEEK.find((d) => d.id === workout.dayOfWeek) ??
            DAYS_OF_WEEK[0]
          const isRest = workout.type === 'rest'
          const isCompleted = workout.status === 'completed'
          const isSkipped = workout.status === 'skipped'

          const volumeLabel =
            workout.distanceKm !== null
              ? `${workout.distanceKm} km`
              : workout.durationMinutes !== null
                ? `${workout.durationMinutes} min`
                : 'Off'

          return (
            <div
              key={workout.id}
              className={[
                'p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-start md:items-center transition-colors duration-120 ease-state-change',
                isCompleted ? 'bg-surface-secondary/40' : 'hover:bg-surface-secondary/30',
              ].join(' ')}
            >
              {/* Day + Type */}
              <div className="md:col-span-2 flex items-center md:flex-col md:items-start justify-between gap-2">
                <span className="text-label-lg text-text-primary">
                  {dayMeta.label}
                </span>
                <Badge variant={getWorkoutTypeBadgeVariant(workout.type)}>
                  {WORKOUT_TYPE_LABELS[workout.type]}
                </Badge>
              </div>

              {/* Workout Title & Target Pace */}
              <div className="md:col-span-5 flex flex-col gap-1 min-w-0">
                <button
                  type="button"
                  onClick={() => onOpenWorkout(workout)}
                  className="text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  <p
                    className={[
                      'text-title-md group-hover:text-primary transition-colors',
                      isSkipped
                        ? 'text-text-secondary line-through'
                        : isRest
                          ? 'text-text-secondary'
                          : 'text-text-primary',
                    ].join(' ')}
                  >
                    {workout.title}
                  </p>
                  <p className="text-caption text-text-secondary truncate mt-0.5">
                    {workout.targetPaceLabel}
                  </p>
                </button>
              </div>

              {/* Distance / Duration */}
              <div className="md:col-span-2 flex items-center justify-between md:block tabular-nums">
                <span className="text-caption text-text-secondary md:hidden">
                  Target
                </span>
                <span
                  className={[
                    'text-label-lg',
                    workout.type === 'long'
                      ? 'text-primary'
                      : 'text-text-primary',
                  ].join(' ')}
                >
                  {volumeLabel}
                </span>
              </div>

              {/* Status & Quick Actions */}
              <div className="md:col-span-3 flex flex-wrap items-center justify-between md:justify-end gap-2">
                {getStatusBadge(workout)}

                <div className="flex items-center gap-1.5">
                  {!isRest ? (
                    <button
                      type="button"
                      onClick={() => onQuickToggleComplete(workout.id)}
                      aria-label={
                        isCompleted
                          ? `Undo completed status for ${workout.title}`
                          : `Mark ${workout.title} as completed`
                      }
                      className="inline-flex items-center gap-1 min-h-9 px-2.5 py-1 rounded-md bg-surface-secondary border border-border text-caption text-text-primary hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      {isCompleted ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-success" aria-hidden="true" />
                      ) : isSkipped ? (
                        <Slash className="w-3.5 h-3.5 text-warning" aria-hidden="true" />
                      ) : (
                        <Circle className="w-3.5 h-3.5 text-text-secondary" aria-hidden="true" />
                      )}
                      <span>{isCompleted ? 'Undo' : 'Done'}</span>
                    </button>
                  ) : null}

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onOpenWorkout(workout)}
                  >
                    Details
                  </Button>
                </div>
              </div>
            </div>
          )
        })}
      </Card>
    </section>
  )
}
