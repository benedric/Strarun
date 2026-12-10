import { useMemo, useState, type FormEvent } from 'react'
import { HeartPulse } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import { UnitSelector } from '../components/pace-predictor/UnitSelector'
import { RacePerformanceInput } from '../components/training-zones/RacePerformanceInput'
import { TrainingZoneList } from '../components/training-zones/TrainingZoneList'
import type {
  DistancePresetId,
  DistanceUnit,
  PaceValidationErrors,
  TargetTimeFields,
} from '../types/pace'
import type { IntervalPaceFields } from '../types/trainingZones'
import { validatePaceInputs } from '../utils/paceCalculator'
import {
  calculateTrainingZones,
  convertPaceFromUnitToKm,
  convertPaceToUnit,
  getOptionalIntervalEstimateSecondsPerKm,
  SAMPLE_TRAINING_ZONES_EXAMPLE,
  secondsToIntervalFields,
  validateIntervalPaceFields,
} from '../utils/trainingZoneCalculator'

interface ValidatedRaceSnapshot {
  distanceKm: number
  distanceLabel: string
  totalSeconds: number
}

const EMPTY_TIME_FIELDS: TargetTimeFields = {
  hours: '',
  minutes: '',
  seconds: '',
}

const EMPTY_INTERVAL_FIELDS: IntervalPaceFields = {
  minutes: '',
  seconds: '',
}

export function TrainingZones() {
  const [selectedPreset, setSelectedPreset] =
    useState<DistancePresetId>('half-marathon')
  const [customDistanceKm, setCustomDistanceKm] = useState('')
  const [timeFields, setTimeFields] =
    useState<TargetTimeFields>(EMPTY_TIME_FIELDS)
  const [unit, setUnit] = useState<DistanceUnit>('km')
  const [errors, setErrors] = useState<PaceValidationErrors>({})
  const [snapshot, setSnapshot] = useState<ValidatedRaceSnapshot | null>(null)

  const [intervalFields, setIntervalFields] = useState<IntervalPaceFields>(
    EMPTY_INTERVAL_FIELDS,
  )
  const [manualIntervalSecondsPerKm, setManualIntervalSecondsPerKm] = useState<
    number | null
  >(null)
  const [intervalError, setIntervalError] = useState<string | undefined>(
    undefined,
  )

  const result = useMemo(() => {
    if (!snapshot) {
      return null
    }
    return calculateTrainingZones(
      snapshot.distanceKm,
      snapshot.totalSeconds,
      unit,
      snapshot.distanceLabel,
      manualIntervalSecondsPerKm,
    )
  }, [snapshot, unit, manualIntervalSecondsPerKm])

  const handleUnitChange = (nextUnit: DistanceUnit) => {
    if (nextUnit === unit) return
    setUnit(nextUnit)
    if (manualIntervalSecondsPerKm !== null) {
      const convertedSecPerUnit = convertPaceToUnit(
        manualIntervalSecondsPerKm,
        nextUnit,
      )
      setIntervalFields(secondsToIntervalFields(convertedSecPerUnit))
      setIntervalError(undefined)
    }
  }

  const handleSelectPreset = (preset: DistancePresetId) => {
    setSelectedPreset(preset)
    if (errors.distance) {
      setErrors((prev) => ({ ...prev, distance: undefined }))
    }
  }

  const handleCustomDistanceChange = (value: string) => {
    setCustomDistanceKm(value)
    if (errors.distance) {
      setErrors((prev) => ({ ...prev, distance: undefined }))
    }
  }

  const handleTimeFieldChange = (
    field: keyof TargetTimeFields,
    nextValue: string,
  ) => {
    setTimeFields((prev) => ({ ...prev, [field]: nextValue }))
    if (errors[field] || errors.time) {
      setErrors((prev) => ({ ...prev, [field]: undefined, time: undefined }))
    }
  }

  const handleGenerate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validatePaceInputs(
      selectedPreset,
      customDistanceKm,
      timeFields,
    )

    if (
      !validation.isValid ||
      validation.distanceKm === null ||
      validation.totalSeconds === null
    ) {
      setErrors(validation.errors)
      setSnapshot(null)
      return
    }

    setErrors({})
    setSnapshot({
      distanceKm: validation.distanceKm,
      distanceLabel: validation.distanceLabel,
      totalSeconds: validation.totalSeconds,
    })
  }

  const handleReset = () => {
    setSelectedPreset('half-marathon')
    setCustomDistanceKm('')
    setTimeFields(EMPTY_TIME_FIELDS)
    setErrors({})
    setSnapshot(null)
    setIntervalFields(EMPTY_INTERVAL_FIELDS)
    setManualIntervalSecondsPerKm(null)
    setIntervalError(undefined)
  }

  const handleLoadExample = () => {
    setSelectedPreset(SAMPLE_TRAINING_ZONES_EXAMPLE.presetId)
    setCustomDistanceKm(SAMPLE_TRAINING_ZONES_EXAMPLE.customDistanceKm)
    setTimeFields(SAMPLE_TRAINING_ZONES_EXAMPLE.timeFields)
    setErrors({})

    const validation = validatePaceInputs(
      SAMPLE_TRAINING_ZONES_EXAMPLE.presetId,
      SAMPLE_TRAINING_ZONES_EXAMPLE.customDistanceKm,
      SAMPLE_TRAINING_ZONES_EXAMPLE.timeFields,
    )

    if (
      validation.isValid &&
      validation.distanceKm !== null &&
      validation.totalSeconds !== null
    ) {
      setSnapshot({
        distanceKm: validation.distanceKm,
        distanceLabel: validation.distanceLabel,
        totalSeconds: validation.totalSeconds,
      })
    }
  }

  const handleIntervalFieldChange = (
    field: keyof IntervalPaceFields,
    nextValue: string,
  ) => {
    const updated = { ...intervalFields, [field]: nextValue }
    setIntervalFields(updated)

    const validation = validateIntervalPaceFields(updated)
    if (!validation.isValid) {
      setIntervalError(validation.error)
      setManualIntervalSecondsPerKm(null)
      return
    }

    setIntervalError(undefined)
    if (validation.isEmpty || validation.secondsPerUnit === null) {
      setManualIntervalSecondsPerKm(null)
      return
    }

    setManualIntervalSecondsPerKm(
      convertPaceFromUnitToKm(validation.secondsPerUnit, unit),
    )
  }

  const handleApplyOptionalIntervalEstimate = () => {
    if (!result) return
    const estimateSecPerKm = getOptionalIntervalEstimateSecondsPerKm(
      result.racePaceSecondsPerKm,
    )
    setManualIntervalSecondsPerKm(estimateSecPerKm)
    setIntervalFields(
      secondsToIntervalFields(convertPaceToUnit(estimateSecPerKm, unit)),
    )
    setIntervalError(undefined)
  }

  const handleClearIntervalPace = () => {
    setIntervalFields(EMPTY_INTERVAL_FIELDS)
    setManualIntervalSecondsPerKm(null)
    setIntervalError(undefined)
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Personalized Training Pace Zones"
        description="Estimate Recovery, Easy, Aerobic, and Tempo pace guidance from your target race pace, plus configure manual interval pace."
        actions={<UnitSelector unit={unit} onChange={handleUnitChange} />}
      />

      <RacePerformanceInput
        selectedPreset={selectedPreset}
        customDistanceKm={customDistanceKm}
        timeFields={timeFields}
        errors={errors}
        onSelectPreset={handleSelectPreset}
        onCustomDistanceChange={handleCustomDistanceChange}
        onTimeFieldChange={handleTimeFieldChange}
        onSubmit={handleGenerate}
        onReset={handleReset}
        onLoadExample={handleLoadExample}
      />

      {result ? (
        <TrainingZoneList
          result={result}
          intervalFields={intervalFields}
          intervalError={intervalError}
          onIntervalFieldChange={handleIntervalFieldChange}
          onApplyOptionalIntervalEstimate={handleApplyOptionalIntervalEstimate}
          onClearIntervalPace={handleClearIntervalPace}
        />
      ) : (
        <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-md bg-surface-secondary border border-border text-primary flex items-center justify-center shrink-0">
              <HeartPulse className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-title-md text-text-primary">
                No training zones generated yet
              </h3>
              <p className="text-body-md text-text-secondary max-w-xl">
                Enter a reference race distance and target finish time above,
                then click{' '}
                <span className="text-text-primary font-medium">
                  Generate zones
                </span>{' '}
                to view estimated pace ranges and sample workout structures.
              </p>
            </div>
          </div>
          <Button variant="secondary" size="md" onClick={handleLoadExample}>
            Load Half Marathon Example
          </Button>
        </Card>
      )}
    </div>
  )
}
