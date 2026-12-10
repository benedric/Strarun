import { useState } from 'react'
import { AlertCircle, Check, Copy, Download } from 'lucide-react'
import type {
  IntervalPaceFields,
  TrainingZonesResult,
} from '../../types/trainingZones'
import {
  formatDuration,
  formatPace,
  getUnitLabel,
} from '../../utils/timeFormatter'
import {
  buildTrainingZonesClipboardText,
  buildTrainingZonesCsv,
} from '../../utils/trainingZoneCalculator'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { TrainingZoneCard } from './TrainingZoneCard'

export interface TrainingZoneListProps {
  result: TrainingZonesResult
  intervalFields: IntervalPaceFields
  intervalError?: string
  onIntervalFieldChange: (
    field: keyof IntervalPaceFields,
    value: string,
  ) => void
  onApplyOptionalIntervalEstimate: () => void
  onClearIntervalPace: () => void
}

interface ActionFeedback {
  tone: 'success' | 'error'
  message: string
}

export function TrainingZoneList({
  result,
  intervalFields,
  intervalError,
  onIntervalFieldChange,
  onApplyOptionalIntervalEstimate,
  onClearIntervalPace,
}: TrainingZoneListProps) {
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null)
  const unitLabel = getUnitLabel(result.unit)

  const handleCopyZones = async () => {
    setFeedback(null)
    const text = buildTrainingZonesClipboardText(result)

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        throw new Error('Clipboard API unavailable.')
      }
      setFeedback({
        tone: 'success',
        message: 'Training zones summary copied to clipboard.',
      })
    } catch {
      setFeedback({
        tone: 'error',
        message:
          'Could not copy to clipboard. Check browser permissions or download CSV instead.',
      })
    }
  }

  const handleDownloadCsv = () => {
    setFeedback(null)

    try {
      const csv = buildTrainingZonesCsv(result)
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `strarun-training-zones-${result.unit}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      setFeedback({
        tone: 'success',
        message: 'Training zones CSV downloaded successfully.',
      })
    } catch {
      setFeedback({
        tone: 'error',
        message: 'Failed to generate CSV file for download.',
      })
    }
  }

  return (
    <section
      aria-labelledby="training-zones-list-heading"
      className="flex flex-col gap-5"
    >
      {/* Reference Summary & Export Header */}
      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3
                id="training-zones-list-heading"
                className="text-title-lg text-text-primary"
              >
                5-Zone Training Pace Matrix
              </h3>
              <Badge variant="primary" role="status">
                Estimated Training Pace Guidance
              </Badge>
            </div>
            <p className="text-caption text-text-secondary tabular-nums">
              Derived from {result.distanceLabel} · Target{' '}
              {formatDuration(result.totalRaceTimeSeconds, true)} · Reference
              Race Pace:{' '}
              <strong className="text-primary font-semibold">
                {formatPace(result.racePaceSecondsPerUnit)} /{unitLabel}
              </strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Copy className="w-3.5 h-3.5" />}
              onClick={handleCopyZones}
            >
              Copy zones
            </Button>
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<Download className="w-3.5 h-3.5" />}
              onClick={handleDownloadCsv}
            >
              Download CSV
            </Button>
          </div>
        </div>

        {feedback ? (
          <div
            role={feedback.tone === 'error' ? 'alert' : 'status'}
            className={[
              'px-3.5 py-2.5 rounded-md border flex items-center gap-2 text-caption',
              feedback.tone === 'success'
                ? 'bg-success-container/60 border-success/30 text-on-success-container'
                : 'bg-danger-container/60 border-danger/30 text-on-danger-container',
            ].join(' ')}
          >
            {feedback.tone === 'success' ? (
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
        ) : null}
      </Card>

      {/* 5 Visually Distinct Zone Cards */}
      <div className="flex flex-col gap-4">
        {result.zones.map((zone) => (
          <TrainingZoneCard
            key={zone.id}
            zone={zone}
            unit={result.unit}
            racePaceSecondsPerKm={result.racePaceSecondsPerKm}
            manualIntervalSecondsPerUnit={result.manualIntervalSecondsPerUnit}
            intervalFields={intervalFields}
            intervalError={intervalError}
            onIntervalFieldChange={onIntervalFieldChange}
            onApplyOptionalIntervalEstimate={onApplyOptionalIntervalEstimate}
            onClearIntervalPace={onClearIntervalPace}
          />
        ))}
      </div>
    </section>
  )
}
