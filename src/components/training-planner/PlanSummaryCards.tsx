import { AlertTriangle, CheckCircle2, Clock, Flag, Footprints, Layers } from 'lucide-react'
import type { GeneratedTrainingPlan } from '../../types/trainingPlanner'
import { formatDuration, formatPace } from '../../utils/timeFormatter'
import { Badge } from '../common/Badge'
import { Card } from '../common/Card'

export interface PlanSummaryCardsProps {
  plan: GeneratedTrainingPlan
}

export function PlanSummaryCards({ plan }: PlanSummaryCardsProps) {
  const activeWeek =
    plan.weeks.find((w) => w.weekNumber === plan.currentWeekNumber) ??
    plan.weeks[0]

  const allTrainableWorkouts = plan.weeks.flatMap((w) =>
    w.workouts.filter((item) => item.type !== 'rest'),
  )
  const completedCount = allTrainableWorkouts.filter(
    (item) => item.status === 'completed',
  ).length
  const totalWorkouts = allTrainableWorkouts.length
  const remainingCount = Math.max(0, totalWorkouts - completedCount)
  const completionPct =
    totalWorkouts > 0 ? Math.round((completedCount / totalWorkouts) * 100) : 0

  return (
    <div className="flex flex-col gap-5">
      {/* Advisory Notes (Realism / Short Program) */}
      {plan.realismNote || plan.shortProgramNote ? (
        <Card
          as="div"
          variant="elevated"
          padding="sm"
          role="note"
          className="border-warning/40 flex items-start gap-3"
        >
          <AlertTriangle
            className="w-5 h-5 text-warning shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1">
            <span className="text-label-lg text-text-primary">
              Plan Evaluation Note
            </span>
            {plan.realismNote ? (
              <p className="text-body-md text-text-secondary">
                {plan.realismNote}
              </p>
            ) : null}
            {plan.shortProgramNote ? (
              <p className="text-body-md text-text-secondary">
                {plan.shortProgramNote}
              </p>
            ) : null}
          </div>
        </Card>
      ) : null}

      {/* 6 Summary Cards */}
      <section
        aria-label="Training plan summary"
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 tabular-nums"
      >
        <Card padding="sm" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1 text-caption text-text-secondary">
            <span>Target Race</span>
            <Flag className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          </div>
          <p className="text-title-md text-text-primary truncate" title={plan.config.distanceLabel}>
            {plan.config.distanceLabel}
          </p>
        </Card>

        <Card padding="sm" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1 text-caption text-text-secondary">
            <span>Target Time</span>
            <Clock className="w-3.5 h-3.5 text-text-secondary shrink-0" aria-hidden="true" />
          </div>
          <p className="text-title-md text-text-primary">
            {formatDuration(plan.config.targetFinishTotalSeconds, true)}
          </p>
        </Card>

        <Card padding="sm" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1 text-caption text-text-secondary">
            <span>Easy Pace</span>
            <Footprints className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
          </div>
          <p className="text-title-md text-success">
            {formatPace(plan.config.easyPaceSecondsPerKm)} /km
          </p>
        </Card>

        <Card padding="sm" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1 text-caption text-text-secondary">
            <span>Duration</span>
            <Layers className="w-3.5 h-3.5 text-text-secondary shrink-0" aria-hidden="true" />
          </div>
          <p className="text-title-md text-text-primary">
            {plan.config.durationWeeks} Weeks
          </p>
        </Card>

        <Card padding="sm" className="flex flex-col justify-between gap-2">
          <span className="text-caption text-text-secondary">Current Week</span>
          <p className="text-title-md text-primary">
            Week {plan.currentWeekNumber} / {plan.config.durationWeeks}
          </p>
        </Card>

        <Card padding="sm" className="flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-1 text-caption text-text-secondary">
            <span>Completed</span>
            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
          </div>
          <p className="text-title-md text-text-primary">
            {completedCount} / {totalWorkouts}
          </p>
        </Card>
      </section>

      {/* Overall Training Progress Bar */}
      <Card as="section" aria-labelledby="training-progress-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 id="training-progress-heading" className="text-title-md text-text-primary">
              Overall Training Progress
            </h3>
            <Badge variant="primary">{activeWeek.phaseLabel}</Badge>
            {activeWeek.isRecoveryWeek ? (
              <Badge variant="success">Recovery Week</Badge>
            ) : null}
          </div>

          <span className="text-title-md text-primary tabular-nums">
            {completionPct}%
          </span>
        </div>

        <div
          className="w-full h-2.5 rounded-full bg-surface-secondary overflow-hidden"
          role="progressbar"
          aria-valuenow={completionPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall training plan completion percentage"
        >
          <div
            className="h-full bg-primary rounded-full transition-all duration-120 ease-state-change"
            style={{ width: `${completionPct}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-caption text-text-secondary tabular-nums">
          <div>
            Completed:{' '}
            <strong className="text-text-primary">{completedCount}</strong>
          </div>
          <div>
            Remaining:{' '}
            <strong className="text-text-primary">{remainingCount}</strong>
          </div>
          <div>
            Current Week:{' '}
            <strong className="text-text-primary">
              Week {plan.currentWeekNumber}
            </strong>
          </div>
          <div>
            Target Race Pace:{' '}
            <strong className="text-primary">
              {formatPace(plan.targetRacePaceSecondsPerKm)} /km
            </strong>
          </div>
        </div>
      </Card>
    </div>
  )
}
