import { useMemo, useState, type FormEvent } from 'react'
import { Calculator, RotateCcw } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import { DistanceSelector } from '../components/pace-predictor/DistanceSelector'
import { PaceSummary } from '../components/pace-predictor/PaceSummary'
import { SplitTable } from '../components/pace-predictor/SplitTable'
import { TargetTimeInput } from '../components/pace-predictor/TargetTimeInput'
import { UnitSelector } from '../components/pace-predictor/UnitSelector'
import type {
  DistancePresetId,
  DistanceUnit,
  PaceValidationErrors,
  TargetTimeFields,
} from '../types/pace'
import {
  calculateRacePaceAndSplits,
  SAMPLE_PACE_EXAMPLE,
  validatePaceInputs,
} from '../utils/paceCalculator'

interface ValidatedInputSnapshot {
  distanceKm: number
  distanceLabel: string
  totalSeconds: number
}

const EMPTY_TIME_FIELDS: TargetTimeFields = {
  hours: '',
  minutes: '',
  seconds: '',
}

export function PacePredictor() {
  const [selectedPreset, setSelectedPreset] =
    useState<DistancePresetId>('half-marathon')
  const [customDistanceKm, setCustomDistanceKm] = useState('')
  const [timeFields, setTimeFields] =
    useState<TargetTimeFields>(EMPTY_TIME_FIELDS)
  const [unit, setUnit] = useState<DistanceUnit>('km')
  const [errors, setErrors] = useState<PaceValidationErrors>({})
  const [calculatedInput, setCalculatedInput] =
    useState<ValidatedInputSnapshot | null>(null)

  const result = useMemo(() => {
    if (!calculatedInput) {
      return null
    }
    return calculateRacePaceAndSplits(
      calculatedInput.distanceKm,
      calculatedInput.totalSeconds,
      unit,
      calculatedInput.distanceLabel,
    )
  }, [calculatedInput, unit])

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

  const handleCalculate = (event: FormEvent<HTMLFormElement>) => {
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
      setCalculatedInput(null)
      return
    }

    setErrors({})
    setCalculatedInput({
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
    setCalculatedInput(null)
  }

  const handleLoadExample = () => {
    setSelectedPreset(SAMPLE_PACE_EXAMPLE.presetId)
    setCustomDistanceKm(SAMPLE_PACE_EXAMPLE.customDistanceKm)
    setTimeFields(SAMPLE_PACE_EXAMPLE.timeFields)
    setErrors({})

    const validation = validatePaceInputs(
      SAMPLE_PACE_EXAMPLE.presetId,
      SAMPLE_PACE_EXAMPLE.customDistanceKm,
      SAMPLE_PACE_EXAMPLE.timeFields,
    )

    if (
      validation.isValid &&
      validation.distanceKm !== null &&
      validation.totalSeconds !== null
    ) {
      setCalculatedInput({
        distanceKm: validation.distanceKm,
        distanceLabel: validation.distanceLabel,
        totalSeconds: validation.totalSeconds,
      })
    }
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Calculate Required Race Pace & Splits"
        description="Enter your target race distance and finish time to generate exact kilometer or mile checkpoints."
        actions={<UnitSelector unit={unit} onChange={setUnit} />}
      />

      {/* Calculator & Summary Grid (Stitch 5/7 split on desktop) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-5 flex flex-col justify-between gap-6">
          <form
            onSubmit={handleCalculate}
            noValidate
            className="flex flex-col justify-between gap-6 h-full"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-title-lg text-text-primary">Race Inputs</h3>
                <button
                  type="button"
                  onClick={handleLoadExample}
                  className="text-caption text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                >
                  Use example
                </button>
              </div>

              <DistanceSelector
                selectedPreset={selectedPreset}
                customDistanceKm={customDistanceKm}
                error={errors.distance}
                onSelectPreset={handleSelectPreset}
                onCustomDistanceChange={handleCustomDistanceChange}
              />

              <TargetTimeInput
                value={timeFields}
                errors={{
                  hours: errors.hours,
                  minutes: errors.minutes,
                  seconds: errors.seconds,
                  time: errors.time,
                }}
                onChange={handleTimeFieldChange}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <Button
                type="submit"
                variant="primary"
                size="md"
                leftIcon={<Calculator className="w-4 h-4" />}
                className="flex-1"
              >
                Calculate pace
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="md"
                leftIcon={<RotateCcw className="w-4 h-4" />}
                onClick={handleReset}
              >
                Reset
              </Button>
            </div>
          </form>
        </Card>

        <div className="lg:col-span-7">
          <PaceSummary result={result} onLoadExample={handleLoadExample} />
        </div>
      </section>

      {/* Split Breakdown Table */}
      {result ? <SplitTable result={result} /> : null}
    </div>
  )
}
