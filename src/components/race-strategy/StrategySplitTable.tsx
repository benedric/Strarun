import { useState } from 'react'
import { AlertCircle, Check, Copy, Download } from 'lucide-react'
import type { StrategySimulationResult } from '../../types/raceStrategy'
import {
  buildStrategyClipboardText,
  buildStrategyCsv,
} from '../../utils/raceStrategyCalculator'
import {
  formatDistanceFixed,
  formatDuration,
  formatPace,
  getUnitLabel,
} from '../../utils/timeFormatter'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

export interface StrategySplitTableProps {
  result: StrategySimulationResult
}

interface ActionFeedback {
  key: string
  tone: 'success' | 'error'
  message: string
}

export function StrategySplitTable({ result }: StrategySplitTableProps) {
  const [feedback, setFeedback] = useState<ActionFeedback | null>(null)
  const unitLabel = getUnitLabel(result.unit)
  const resultKey = `${result.strategy}-${result.unit}-${result.distanceKm}-${result.targetTotalSeconds}`
  const activeFeedback = feedback && feedback.key === resultKey ? feedback : null

  const handleCopyResults = async () => {
    setFeedback(null)
    const text = buildStrategyClipboardText(result)

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        throw new Error('Clipboard API unavailable.')
      }
      setFeedback({
        key: resultKey,
        tone: 'success',
        message: `${result.label} summary and splits copied to clipboard.`,
      })
    } catch {
      setFeedback({
        key: resultKey,
        tone: 'error',
        message:
          'Could not copy to clipboard. Check browser permissions or download CSV instead.',
      })
    }
  }

  const handleDownloadCsv = () => {
    setFeedback(null)

    try {
      const csv = buildStrategyCsv(result)
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      const safeDist = formatDistanceFixed(result.distanceKm, 2).replace('.', '-')
      link.href = url
      link.download = `strarun-${result.strategy}-split-${safeDist}km-${result.unit}.csv`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      setFeedback({
        key: resultKey,
        tone: 'success',
        message: `${result.label} CSV downloaded successfully.`,
      })
    } catch {
      setFeedback({
        key: resultKey,
        tone: 'error',
        message: 'Failed to generate CSV file for download.',
      })
    }
  }

  return (
    <Card
      as="section"
      aria-labelledby="strategy-splits-heading"
      className="flex flex-col gap-5"
    >
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3
              id="strategy-splits-heading"
              className="text-title-lg text-text-primary"
            >
              {result.label} Split Breakdown
            </h3>
            <Badge variant="primary">Selected Strategy</Badge>
          </div>
          <p className="text-caption text-text-secondary tabular-nums">
            {result.distanceLabel} · Target{' '}
            {formatDuration(result.targetTotalSeconds, true)} · Avg{' '}
            {formatPace(result.averagePaceSecondsPerUnit)} /{unitLabel}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<Copy className="w-3.5 h-3.5" />}
            onClick={handleCopyResults}
          >
            Copy results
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
      </header>

      {activeFeedback ? (
        <div
          role={activeFeedback.tone === 'error' ? 'alert' : 'status'}
          className={[
            'px-3.5 py-2.5 rounded-md border flex items-center gap-2 text-caption',
            activeFeedback.tone === 'success'
              ? 'bg-success-container/60 border-success/30 text-on-success-container'
              : 'bg-danger-container/60 border-danger/30 text-on-danger-container',
          ].join(' ')}
        >
          {activeFeedback.tone === 'success' ? (
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{activeFeedback.message}</span>
        </div>
      ) : null}

      {/* Mobile stacked split cards (< sm) */}
      <div className="sm:hidden flex flex-col divide-y divide-border border-t border-border tabular-nums">
        {result.splits.map((split) => (
          <div
            key={split.splitNumber}
            className={[
              'py-3.5 px-2 flex flex-col gap-2',
              split.isFinal
                ? 'bg-primary/10 rounded-md px-3 mt-1 border border-primary/30'
                : '',
            ].join(' ')}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={[
                    'text-label-lg truncate',
                    split.isFinal ? 'text-primary' : 'text-text-primary',
                  ].join(' ')}
                >
                  {split.label}
                </span>
                {split.isPartial ? (
                  <Badge variant="neutral">Partial</Badge>
                ) : null}
              </div>
              <span
                className={[
                  'text-label-lg shrink-0',
                  split.isFinal ? 'text-primary' : 'text-text-primary',
                ].join(' ')}
              >
                {formatDuration(split.cumulativeTimeSeconds, true)}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-caption text-text-secondary">
              <div>
                <span className="block">Segment</span>
                <span className="text-text-primary">
                  {formatDistanceFixed(split.segmentDistance, 2)} {unitLabel}
                </span>
              </div>
              <div>
                <span className="block">Target Pace</span>
                <span className="text-primary">
                  {formatPace(split.paceSecondsPerUnit)} /{unitLabel}
                </span>
              </div>
              <div className="text-right">
                <span className="block">Split Time</span>
                <span className="text-text-primary">
                  {formatDuration(split.splitTimeSeconds)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Tablet & Desktop Semantic Table (sm+) */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border text-text-secondary text-caption">
              <th scope="col" className="py-2.5 pr-4 font-medium">
                Split
              </th>
              <th scope="col" className="py-2.5 px-4 font-medium">
                Distance
              </th>
              <th scope="col" className="py-2.5 px-4 font-medium">
                Target Pace
              </th>
              <th scope="col" className="py-2.5 px-4 font-medium">
                Split Time
              </th>
              <th scope="col" className="py-2.5 pl-4 font-medium text-right">
                Cumulative Time
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-body-md tabular-nums">
            {result.splits.map((split) => (
              <tr
                key={split.splitNumber}
                className={split.isFinal ? 'bg-primary/10' : undefined}
              >
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <span
                      className={
                        split.isFinal
                          ? 'text-primary font-semibold'
                          : 'text-text-primary font-medium'
                      }
                    >
                      {split.label}
                    </span>
                    {split.isPartial ? (
                      <Badge variant="neutral">
                        {formatDistanceFixed(split.segmentDistance, 2)}{' '}
                        {unitLabel}
                      </Badge>
                    ) : null}
                  </div>
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {formatDistanceFixed(split.cumulativeDistance, 2)} {unitLabel}
                </td>
                <td
                  className={[
                    'py-3 px-4',
                    split.isFinal
                      ? 'text-primary font-semibold'
                      : 'text-primary font-medium',
                  ].join(' ')}
                >
                  {formatPace(split.paceSecondsPerUnit)} /{unitLabel}
                </td>
                <td className="py-3 px-4 text-text-primary">
                  {formatDuration(split.splitTimeSeconds)}
                </td>
                <td
                  className={[
                    'py-3 pl-4 text-right',
                    split.isFinal
                      ? 'text-primary font-semibold'
                      : 'text-text-primary font-medium',
                  ].join(' ')}
                >
                  {formatDuration(split.cumulativeTimeSeconds, true)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
