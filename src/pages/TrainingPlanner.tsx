import { useEffect, useState, type FormEvent } from 'react'
import { Pencil, RefreshCw, Trash2 } from 'lucide-react'
import { Button } from '../components/common/Button'
import { PageHeader } from '../components/common/PageHeader'
import { PlanSummaryCards } from '../components/training-planner/PlanSummaryCards'
import { TrainingPlanSetupForm } from '../components/training-planner/TrainingPlanSetupForm'
import { WeeklyCalendar } from '../components/training-planner/WeeklyCalendar'
import { WorkoutDetailModal } from '../components/training-planner/WorkoutDetailModal'
import type {
  GeneratedTrainingPlan,
  PlannedWorkout,
  TrainingPlanFormErrors,
  TrainingPlanFormValues,
} from '../types/trainingPlanner'
import {
  configToFormValues,
  DEFAULT_PLAN_FORM_VALUES,
  generateTrainingPlan,
  validateTrainingPlanForm,
} from '../utils/trainingPlanGenerator'
import {
  clearStoredTrainingPlan,
  loadStoredTrainingPlan,
  saveStoredTrainingPlan,
} from '../utils/trainingPlannerStorage'

type PendingDangerAction = 'regenerate' | 'reset' | null

export function TrainingPlanner() {
  const [plan, setPlan] = useState<GeneratedTrainingPlan | null>(() =>
    loadStoredTrainingPlan(),
  )
  const [formValues, setFormValues] = useState<TrainingPlanFormValues>(() =>
    plan ? configToFormValues(plan.config) : DEFAULT_PLAN_FORM_VALUES,
  )
  const [formErrors, setFormErrors] = useState<TrainingPlanFormErrors>({})
  const [isEditingConfig, setIsEditingConfig] = useState(false)
  const [pendingAction, setPendingAction] =
    useState<PendingDangerAction>(null)
  const [selectedWorkoutId, setSelectedWorkoutId] = useState<string | null>(
    null,
  )

  useEffect(() => {
    if (plan) {
      saveStoredTrainingPlan(plan)
    }
  }, [plan])

  useEffect(() => {
    if (!pendingAction) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPendingAction(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [pendingAction])

  const activeWeek = plan
    ? (plan.weeks.find((w) => w.weekNumber === plan.currentWeekNumber) ??
      plan.weeks[0])
    : null

  const activeWorkout =
    activeWeek && selectedWorkoutId
      ? (activeWeek.workouts.find((w) => w.id === selectedWorkoutId) ?? null)
      : null

  const handleSubmitForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validateTrainingPlanForm(formValues)
    if (!validation.isValid || !validation.config) {
      setFormErrors(validation.errors)
      return
    }

    setFormErrors({})
    const generated = generateTrainingPlan(validation.config)
    setPlan(generated)
    setIsEditingConfig(false)
    setPendingAction(null)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleConfirmRegenerate = () => {
    if (!plan) return
    const regenerated = generateTrainingPlan(plan.config)
    setPlan(regenerated)
    setPendingAction(null)
    setSelectedWorkoutId(null)
  }

  const handleConfirmReset = () => {
    clearStoredTrainingPlan()
    setPlan(null)
    setFormValues(DEFAULT_PLAN_FORM_VALUES)
    setFormErrors({})
    setIsEditingConfig(false)
    setPendingAction(null)
    setSelectedWorkoutId(null)
  }

  const handleChangeWeek = (nextWeek: number) => {
    if (!plan) return
    const clamped = Math.max(1, Math.min(plan.weeks.length, nextWeek))
    setPlan({ ...plan, currentWeekNumber: clamped })
    setSelectedWorkoutId(null)
  }

  const handleUpdateWorkout = (updatedWorkout: PlannedWorkout) => {
    if (!plan) return

    const updatedWeeks = plan.weeks.map((week) => {
      if (week.weekNumber !== plan.currentWeekNumber) return week
      const nextWorkouts = week.workouts.map((item) =>
        item.id === updatedWorkout.id ? updatedWorkout : item,
      )
      const plannedDistanceKm = Number(
        nextWorkouts
          .reduce((sum, w) => sum + (w.distanceKm ?? 0), 0)
          .toFixed(1),
      )
      const trainingSessionCount = nextWorkouts.filter(
        (w) => w.type !== 'rest',
      ).length
      const restDayCount = nextWorkouts.filter((w) => w.type === 'rest').length

      return {
        ...week,
        plannedDistanceKm,
        trainingSessionCount,
        restDayCount,
        workouts: nextWorkouts,
      }
    })

    setPlan({ ...plan, weeks: updatedWeeks })
  }

  const handleQuickToggleComplete = (workoutId: string) => {
    if (!activeWeek) return
    const target = activeWeek.workouts.find((w) => w.id === workoutId)
    if (!target || target.type === 'rest') return
    handleUpdateWorkout({
      ...target,
      status: target.status === 'completed' ? 'planned' : 'completed',
    })
  }

  const showSetupForm = !plan || isEditingConfig

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Training Planner"
        description={
          showSetupForm
            ? 'Configure your current running baseline, race target, program duration, and weekly availability to build a structured progressive plan.'
            : 'Track your weekly running phases, log completed workouts, and adjust individual sessions while keeping full control of your schedule.'
        }
        actions={
          plan && !isEditingConfig ? (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Pencil className="w-3.5 h-3.5" />}
                onClick={() => {
                  setFormValues(configToFormValues(plan.config))
                  setFormErrors({})
                  setIsEditingConfig(true)
                  setPendingAction(null)
                }}
              >
                Edit Plan
              </Button>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={() => setPendingAction('regenerate')}
              >
                Regenerate
              </Button>
              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                onClick={() => setPendingAction('reset')}
              >
                Reset Plan
              </Button>
            </div>
          ) : null
        }
      />

      {/* Confirmation Banner for Regenerate / Reset */}
      {pendingAction ? (
        <div
          role="alertdialog"
          aria-labelledby="plan-confirm-title"
          className="p-4 rounded-lg bg-danger-container/50 border border-danger/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex flex-col gap-0.5">
            <p
              id="plan-confirm-title"
              className="text-label-lg text-on-danger-container"
            >
              {pendingAction === 'regenerate'
                ? 'Regenerate training plan?'
                : 'Reset and delete current training plan?'}
            </p>
            <p className="text-caption text-on-danger-container/80">
              {pendingAction === 'regenerate'
                ? 'Regenerating rebuilds every week from your current settings and resets logged workout progress.'
                : 'This permanently clears your saved schedule, workout completion records, and notes from this browser.'}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setPendingAction(null)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={
                pendingAction === 'regenerate'
                  ? handleConfirmRegenerate
                  : handleConfirmReset
              }
            >
              {pendingAction === 'regenerate'
                ? 'Confirm Regenerate'
                : 'Confirm Reset'}
            </Button>
          </div>
        </div>
      ) : null}

      {showSetupForm ? (
        <TrainingPlanSetupForm
          values={formValues}
          errors={formErrors}
          isEditingExisting={Boolean(plan)}
          onChange={(next) => {
            setFormValues(next)
            if (Object.keys(formErrors).length > 0) {
              setFormErrors({})
            }
          }}
          onSubmit={handleSubmitForm}
          onCancelEdit={plan ? () => setIsEditingConfig(false) : undefined}
        />
      ) : plan && activeWeek ? (
        <>
          <PlanSummaryCards plan={plan} />

          <WeeklyCalendar
            week={activeWeek}
            totalWeeks={plan.weeks.length}
            onPrevWeek={() => handleChangeWeek(plan.currentWeekNumber - 1)}
            onNextWeek={() => handleChangeWeek(plan.currentWeekNumber + 1)}
            onOpenWorkout={(workout) => setSelectedWorkoutId(workout.id)}
            onQuickToggleComplete={handleQuickToggleComplete}
          />
        </>
      ) : null}

      {plan && activeWeek && activeWorkout ? (
        <WorkoutDetailModal
          key={activeWorkout.id}
          workout={activeWorkout}
          weekNumber={activeWeek.weekNumber}
          onClose={() => setSelectedWorkoutId(null)}
          onUpdateWorkout={handleUpdateWorkout}
        />
      ) : null}
    </div>
  )
}
