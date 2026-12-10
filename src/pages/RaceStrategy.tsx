import { useMemo, useState, type FormEvent } from 'react'
import { Route } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import { UnitSelector } from '../components/pace-predictor/UnitSelector'
import { PaceProgressionChart } from '../components/race-strategy/PaceProgressionChart'
import { StrategyComparison } from '../components/race-strategy/StrategyComparison'
import { StrategyConfiguration } from '../components/race-strategy/StrategyConfiguration'
import { StrategySelector } from '../components/race-strategy/StrategySelector'
import { StrategySplitTable } from '../components/race-strategy/StrategySplitTable'
import type {
  DistancePresetId,
  DistanceUnit,
  TargetTimeFields,
} from '../types/pace'
import type {
  StrategyConfigValidationErrors,
  StrategyType,
} from '../types/raceStrategy'
import {
  DEFAULT_TRANSITION_PERCENT,
  DEFAULT_VARIATION_SEC_PER_KM,
  SAMPLE_STRATEGY_EXAMPLE,
  simulateAllRaceStrategies,
  validateStrategyInputs,
} from '../utils/raceStrategyCalculator'

interface ValidatedStrategySnapshot {
  distanceKm: number
  distanceLabel: string
  totalSeconds: number
}

const EMPTY_TIME_FIELDS: TargetTimeFields = {
  hours: '',
  minutes: '',
  seconds: '',
}

export function RaceStrategy() {
  const [selectedPreset, setSelectedPreset] =
    useState<DistancePresetId>('half-marathon')
  const [customDistanceKm, setCustomDistanceKm] = useState('')
  const [timeFields, setTimeFields] =
    useState<TargetTimeFields>(EMPTY_TIME_FIELDS)
  const [unit, setUnit] = useState<DistanceUnit>('km')
  const [selectedStrategy, setSelectedStrategy] =
    useState<StrategyType>('negative')
  const [variationSecondsPerKm, setVariationSecondsPerKm] = useState(
    DEFAULT_VARIATION_SEC_PER_KM,
  )
  const [transitionPercent, setTransitionPercent] = useState(
    DEFAULT_TRANSITION_PERCENT,
  )
  const [errors, setErrors] = useState<StrategyConfigValidationErrors>({})
  const [snapshot, setSnapshot] = useState<ValidatedStrategySnapshot | null>(
    null,
  )

  const comparison = useMemo(() => {
    if (!snapshot) {
      return null
    }
    return simulateAllRaceStrategies(
      snapshot.distanceKm,
      snapshot.totalSeconds,
      unit,
      variationSecondsPerKm,
      transitionPercent,
      snapshot.distanceLabel,
    )
  }, [snapshot, unit, variationSecondsPerKm, transitionPercent])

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

  const handleVariationChange = (value: number) => {
    setVariationSecondsPerKm(value)
    if (errors.variation) {
      setErrors((prev) => ({ ...prev, variation: undefined }))
    }
  }

  const handleTransitionChange = (value: number) => {
    setTransitionPercent(value)
    if (errors.transition) {
      setErrors((prev) => ({ ...prev, transition: undefined }))
    }
  }

  const handleSimulate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const validation = validateStrategyInputs(
      selectedPreset,
      customDistanceKm,
      timeFields,
      variationSecondsPerKm,
      transitionPercent,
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
    setSelectedStrategy('negative')
    setVariationSecondsPerKm(DEFAULT_VARIATION_SEC_PER_KM)
    setTransitionPercent(DEFAULT_TRANSITION_PERCENT)
    setErrors({})
    setSnapshot(null)
  }

  const handleLoadExample = () => {
    setSelectedPreset(SAMPLE_STRATEGY_EXAMPLE.presetId)
    setCustomDistanceKm(SAMPLE_STRATEGY_EXAMPLE.customDistanceKm)
    setTimeFields(SAMPLE_STRATEGY_EXAMPLE.timeFields)
    setVariationSecondsPerKm(SAMPLE_STRATEGY_EXAMPLE.variationSecondsPerKm)
    setTransitionPercent(SAMPLE_STRATEGY_EXAMPLE.transitionPercent)
    setErrors({})

    const validation = validateStrategyInputs(
      SAMPLE_STRATEGY_EXAMPLE.presetId,
      SAMPLE_STRATEGY_EXAMPLE.customDistanceKm,
      SAMPLE_STRATEGY_EXAMPLE.timeFields,
      SAMPLE_STRATEGY_EXAMPLE.variationSecondsPerKm,
      SAMPLE_STRATEGY_EXAMPLE.transitionPercent,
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

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Simulate Your Race Splits"
        description="Compare normalized Even Split, Negative Split, and Positive Split pacing strategies for your target finish time."
        actions={
          <div className="flex flex-wrap items-center gap-3">
            <UnitSelector unit={unit} onChange={setUnit} />
            <StrategySelector
              selectedStrategy={selectedStrategy}
              onSelect={setSelectedStrategy}
            />
          </div>
        }
      />

      <StrategyConfiguration
        selectedPreset={selectedPreset}
        customDistanceKm={customDistanceKm}
        timeFields={timeFields}
        variationSecondsPerKm={variationSecondsPerKm}
        transitionPercent={transitionPercent}
        errors={errors}
        onSelectPreset={handleSelectPreset}
        onCustomDistanceChange={handleCustomDistanceChange}
        onTimeFieldChange={handleTimeFieldChange}
        onVariationChange={handleVariationChange}
        onTransitionChange={handleTransitionChange}
        onSubmit={handleSimulate}
        onReset={handleReset}
        onLoadExample={handleLoadExample}
      />

      {comparison ? (
        <>
          <StrategyComparison
            comparison={comparison}
            selectedStrategy={selectedStrategy}
            onSelectStrategy={setSelectedStrategy}
          />

          <PaceProgressionChart
            comparison={comparison}
            selectedStrategy={selectedStrategy}
            onSelectStrategy={setSelectedStrategy}
          />

          <StrategySplitTable
            result={comparison.strategies[selectedStrategy]}
          />
        </>
      ) : (
        <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="w-10 h-10 rounded-md bg-surface-secondary border border-border text-primary flex items-center justify-center shrink-0">
              <Route className="w-5 h-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="text-title-md text-text-primary">
                No strategy simulated yet
              </h3>
              <p className="text-body-md text-text-secondary max-w-xl">
                Enter a race distance and target finish time above, then click{' '}
                <span className="text-text-primary font-medium">Simulate</span>{' '}
                to compare Even, Negative, and Positive split profiles.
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
