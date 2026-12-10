import type { FormEvent } from 'react'
import { CalendarDays } from 'lucide-react'
import type {
  DayOfWeek,
  DurationPresetId,
  TrainingPlanFormErrors,
  TrainingPlanFormValues,
} from '../../types/trainingPlanner'
import {
  DAYS_OF_WEEK,
  DURATION_PRESETS,
} from '../../utils/trainingPlanGenerator'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { Input } from '../common/Input'
import { DistanceSelector } from '../pace-predictor/DistanceSelector'
import { TargetTimeInput } from '../pace-predictor/TargetTimeInput'

export interface TrainingPlanSetupFormProps {
  values: TrainingPlanFormValues
  errors: TrainingPlanFormErrors
  isEditingExisting: boolean
  onChange: (next: TrainingPlanFormValues) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onCancelEdit?: () => void
}

export function TrainingPlanSetupForm({
  values,
  errors,
  isEditingExisting,
  onChange,
  onSubmit,
  onCancelEdit,
}: TrainingPlanSetupFormProps) {
  const handleToggleDay = (day: DayOfWeek) => {
    const exists = values.availableDays.includes(day)
    let nextDays: DayOfWeek[]

    if (exists) {
      nextDays = values.availableDays.filter((item) => item !== day)
    } else {
      if (values.availableDays.length >= values.trainingDaysPerWeek) {
        return
      }
      nextDays = [...values.availableDays, day]
    }

    const nextLongRunDay = nextDays.includes(values.preferredLongRunDay)
      ? values.preferredLongRunDay
      : (nextDays[nextDays.length - 1] ?? values.preferredLongRunDay)

    onChange({
      ...values,
      availableDays: nextDays,
      preferredLongRunDay: nextLongRunDay,
    })
  }

  const handleTrainingDaysPerWeekChange = (days: number) => {
    let nextAvailable = [...values.availableDays]
    if (nextAvailable.length > days) {
      nextAvailable = nextAvailable.slice(0, days)
    } else if (nextAvailable.length < days) {
      const defaultsOrder: DayOfWeek[] = [
        'sunday',
        'tuesday',
        'thursday',
        'saturday',
        'wednesday',
        'friday',
        'monday',
      ]
      for (const candidate of defaultsOrder) {
        if (nextAvailable.length >= days) break
        if (!nextAvailable.includes(candidate)) {
          nextAvailable.push(candidate)
        }
      }
    }

    const nextLongDay = nextAvailable.includes(values.preferredLongRunDay)
      ? values.preferredLongRunDay
      : (nextAvailable[0] ?? 'sunday')

    onChange({
      ...values,
      trainingDaysPerWeek: days,
      availableDays: nextAvailable,
      preferredLongRunDay: nextLongDay,
    })
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {/* A. Current Running Condition */}
      <Card as="section" aria-labelledby="setup-condition-heading" className="flex flex-col gap-5">
        <div>
          <h3 id="setup-condition-heading" className="text-title-lg text-text-primary">
            1. Current Running Condition
          </h3>
          <p className="text-caption text-text-secondary mt-0.5">
            Your current baseline anchors starting volume and easy run pacing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 flex flex-col gap-2">
            <span className="text-caption text-text-secondary">
              Current Easy Run Pace (MM : SS /km)
            </span>
            <div className="grid grid-cols-2 gap-3">
              <Input
                label="Minutes"
                type="text"
                inputMode="numeric"
                placeholder="6"
                value={values.easyPaceMinutes}
                onChange={(event) =>
                  onChange({ ...values, easyPaceMinutes: event.target.value })
                }
                tabular
              />
              <Input
                label="Seconds (0-59)"
                type="text"
                inputMode="numeric"
                placeholder="30"
                value={values.easyPaceSeconds}
                onChange={(event) =>
                  onChange({ ...values, easyPaceSeconds: event.target.value })
                }
                tabular
              />
            </div>
            {errors.easyPace ? (
              <p role="alert" className="text-caption text-danger">
                {errors.easyPace}
              </p>
            ) : null}
          </div>

          <div className="md:col-span-4">
            <Input
              label="Current Weekly Mileage (km)"
              type="number"
              inputMode="decimal"
              step="any"
              min="1"
              placeholder="e.g. 25"
              value={values.currentWeeklyMileageKm}
              onChange={(event) =>
                onChange({
                  ...values,
                  currentWeeklyMileageKm: event.target.value,
                })
              }
              hint="Average kilometers run per week right now."
              error={errors.weeklyMileage}
              tabular
            />
          </div>

          <div className="md:col-span-3">
            <Input
              label="Current Frequency (days/wk)"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 4"
              value={values.currentFrequency}
              onChange={(event) =>
                onChange({ ...values, currentFrequency: event.target.value })
              }
              hint="1 to 7 days."
              error={errors.currentFrequency}
              tabular
            />
          </div>
        </div>
      </Card>

      {/* B. Race Target */}
      <Card as="section" aria-labelledby="setup-target-heading" className="flex flex-col gap-5">
        <div>
          <h3 id="setup-target-heading" className="text-title-lg text-text-primary">
            2. Race Target
          </h3>
          <p className="text-caption text-text-secondary mt-0.5">
            Select your goal race distance and target finish time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6">
            <DistanceSelector
              selectedPreset={values.racePreset}
              customDistanceKm={values.customDistanceKm}
              error={errors.distance}
              onSelectPreset={(preset) =>
                onChange({ ...values, racePreset: preset })
              }
              onCustomDistanceChange={(val) =>
                onChange({ ...values, customDistanceKm: val })
              }
            />
          </div>
          <div className="lg:col-span-6">
            <TargetTimeInput
              value={{
                hours: values.targetFinishHours,
                minutes: values.targetFinishMinutes,
                seconds: values.targetFinishSeconds,
              }}
              errors={{
                hours: errors.hours,
                minutes: errors.minutes,
                seconds: errors.seconds,
                time: errors.time,
              }}
              onChange={(field, val) => {
                if (field === 'hours') {
                  onChange({ ...values, targetFinishHours: val })
                } else if (field === 'minutes') {
                  onChange({ ...values, targetFinishMinutes: val })
                } else {
                  onChange({ ...values, targetFinishSeconds: val })
                }
              }}
            />
          </div>
        </div>
      </Card>

      {/* C. Program Duration & D. Training Availability */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card as="section" aria-labelledby="setup-duration-heading" className="lg:col-span-5 flex flex-col gap-4">
          <div>
            <h3 id="setup-duration-heading" className="text-title-lg text-text-primary">
              3. Program Duration
            </h3>
            <p className="text-caption text-text-secondary mt-0.5">
              Phases adapt dynamically to your build length.
            </p>
          </div>

          <div
            role="group"
            aria-label="Program duration presets"
            className="grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {DURATION_PRESETS.map((preset) => {
              const isSelected = values.durationPreset === preset.id
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() =>
                    onChange({
                      ...values,
                      durationPreset: preset.id as DurationPresetId,
                    })
                  }
                  className={[
                    'min-h-11 px-3 py-2 rounded-md border text-label-md transition-colors duration-120 ease-state-change',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                    preset.id === 'custom' ? 'col-span-2 sm:col-span-3' : '',
                    isSelected
                      ? 'bg-primary text-on-primary border-primary font-semibold'
                      : 'bg-surface-secondary border-border text-text-primary hover:border-primary/50',
                  ].join(' ')}
                >
                  {preset.label}
                </button>
              )
            })}
          </div>

          {values.durationPreset === 'custom' ? (
            <Input
              label="Custom Duration (weeks)"
              type="text"
              inputMode="numeric"
              placeholder="e.g. 10"
              value={values.customDurationWeeks}
              onChange={(event) =>
                onChange({ ...values, customDurationWeeks: event.target.value })
              }
              hint="Enter between 2 and 36 weeks."
              error={errors.duration}
              tabular
            />
          ) : errors.duration ? (
            <p role="alert" className="text-caption text-danger">
              {errors.duration}
            </p>
          ) : null}
        </Card>

        <Card as="section" aria-labelledby="setup-availability-heading" className="lg:col-span-7 flex flex-col gap-5">
          <div>
            <h3 id="setup-availability-heading" className="text-title-lg text-text-primary">
              4. Training Availability
            </h3>
            <p className="text-caption text-text-secondary mt-0.5">
              Choose how many days per week you will run, which days, and your
              preferred long run day.
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-caption text-text-secondary">
              Training Days per Week (3 to 6)
            </span>
            <div role="group" aria-label="Training days per week" className="grid grid-cols-4 gap-2 max-w-sm">
              {[3, 4, 5, 6].map((count) => {
                const isSelected = values.trainingDaysPerWeek === count
                return (
                  <button
                    key={count}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleTrainingDaysPerWeekChange(count)}
                    className={[
                      'min-h-11 px-3 py-2 rounded-md border text-label-lg tabular-nums transition-colors duration-120 ease-state-change',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      isSelected
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-secondary border-border text-text-primary hover:border-primary/50',
                    ].join(' ')}
                  >
                    {count}d
                  </button>
                )
              })}
            </div>
            {errors.trainingDays ? (
              <p role="alert" className="text-caption text-danger">
                {errors.trainingDays}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-caption text-text-secondary">
                Available Training Days ({values.availableDays.length} /{' '}
                {values.trainingDaysPerWeek} selected)
              </span>
            </div>
            <div role="group" aria-label="Available days of the week" className="grid grid-cols-4 sm:grid-cols-7 gap-2">
              {DAYS_OF_WEEK.map((day) => {
                const isSelected = values.availableDays.includes(day.id)
                const atLimit =
                  !isSelected &&
                  values.availableDays.length >= values.trainingDaysPerWeek

                return (
                  <button
                    key={day.id}
                    type="button"
                    aria-pressed={isSelected}
                    disabled={atLimit}
                    onClick={() => handleToggleDay(day.id)}
                    className={[
                      'min-h-11 px-2 py-2 rounded-md border text-label-md transition-colors duration-120 ease-state-change',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                      'disabled:opacity-40',
                      isSelected
                        ? 'bg-primary text-on-primary border-primary font-semibold'
                        : 'bg-surface-secondary border-border text-text-primary hover:border-primary/50',
                    ].join(' ')}
                  >
                    {day.short}
                  </button>
                )
              })}
            </div>
            {errors.availableDays ? (
              <p role="alert" className="text-caption text-danger">
                {errors.availableDays}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="preferred-long-run-day"
                className="text-caption text-text-secondary"
              >
                Preferred Long Run Day
              </label>
              <select
                id="preferred-long-run-day"
                value={values.preferredLongRunDay}
                onChange={(event) =>
                  onChange({
                    ...values,
                    preferredLongRunDay: event.target.value as DayOfWeek,
                  })
                }
                className="w-full min-h-11 px-3 py-2 rounded-md bg-surface-secondary border border-border text-body-md text-text-primary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                {DAYS_OF_WEEK.filter((d) =>
                  values.availableDays.includes(d.id),
                ).map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.label}
                  </option>
                ))}
              </select>
              {errors.longRunDay ? (
                <p role="alert" className="text-caption text-danger">
                  {errors.longRunDay}
                </p>
              ) : null}
            </div>

            <Input
              label="Optional Interval Pace (manual)"
              type="text"
              placeholder="e.g. 04:45 /km"
              value={values.customIntervalPaceLabel}
              onChange={(event) =>
                onChange({
                  ...values,
                  customIntervalPaceLabel: event.target.value,
                })
              }
              hint="Leave blank to use adjustable effort cues."
            />
          </div>
        </Card>
      </div>

      {/* Submit Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-caption text-text-secondary">
          Target finish time is a planning reference, not a performance guarantee.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          {isEditingExisting && onCancelEdit ? (
            <Button variant="secondary" size="md" onClick={onCancelEdit}>
              Cancel
            </Button>
          ) : null}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            leftIcon={<CalendarDays className="w-4 h-4" />}
          >
            {isEditingExisting
              ? 'Save & Regenerate Plan'
              : 'Generate Training Plan'}
          </Button>
        </div>
      </div>
    </form>
  )
}
