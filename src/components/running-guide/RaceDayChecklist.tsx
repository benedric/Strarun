import { useEffect, useState } from 'react'
import { CheckCheck, RotateCcw } from 'lucide-react'
import {
  ALL_CHECKLIST_ITEM_IDS,
  RACE_DAY_CHECKLIST_SECTIONS,
} from '../../constants/raceDayChecklist'
import {
  calculateChecklistPercentage,
  clearChecklistStorage,
  loadChecklistCompletedIds,
  saveChecklistCompletedIds,
} from '../../utils/checklistStorage'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'

export function RaceDayChecklist() {
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    loadChecklistCompletedIds(),
  )
  const [confirmingReset, setConfirmingReset] = useState(false)

  const totalCount = ALL_CHECKLIST_ITEM_IDS.length
  const completedSet = new Set(completedIds)
  const completedCount = completedSet.size
  const percentage = calculateChecklistPercentage(completedCount, totalCount)

  useEffect(() => {
    if (!confirmingReset) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmingReset(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [confirmingReset])

  const handleToggleItem = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
      saveChecklistCompletedIds(next)
      return next
    })
  }

  const handleMarkAllComplete = () => {
    setConfirmingReset(false)
    const all = [...ALL_CHECKLIST_ITEM_IDS]
    setCompletedIds(all)
    saveChecklistCompletedIds(all)
  }

  const handleConfirmReset = () => {
    setCompletedIds([])
    clearChecklistStorage()
    setConfirmingReset(false)
  }

  return (
    <section aria-labelledby="checklist-heading" className="flex flex-col gap-6">
      {/* Progress Summary Card */}
      <Card className="flex flex-col gap-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3
                id="checklist-heading"
                className="text-title-lg text-text-primary"
              >
                Race Day Checklist
              </h3>
              <Badge
                variant={percentage === 100 ? 'success' : 'primary'}
                role="status"
              >
                {percentage}% Complete
              </Badge>
            </div>
            <p className="text-caption text-text-secondary tabular-nums">
              {completedCount} of {totalCount} items completed · Saved
              automatically in this browser
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<CheckCheck className="w-4 h-4" />}
              disabled={completedCount === totalCount}
              onClick={handleMarkAllComplete}
            >
              Mark all complete
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              disabled={completedCount === 0}
              onClick={() => setConfirmingReset(true)}
            >
              Reset checklist
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        <div
          className="w-full h-2.5 rounded-full bg-surface-secondary overflow-hidden"
          role="progressbar"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Race day checklist completion progress"
        >
          <div
            className="h-full bg-primary rounded-full transition-all duration-120 ease-state-change"
            style={{ width: `${percentage}%` }}
          />
        </div>

        {/* Reset Confirmation Banner */}
        {confirmingReset ? (
          <div
            role="alertdialog"
            aria-labelledby="reset-confirm-title"
            className="p-4 rounded-md bg-danger-container/50 border border-danger/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex flex-col gap-0.5">
              <p
                id="reset-confirm-title"
                className="text-label-lg text-on-danger-container"
              >
                Reset all checklist progress?
              </p>
              <p className="text-caption text-on-danger-container/80">
                This will uncheck all {completedCount} completed items and clear
                saved progress.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setConfirmingReset(false)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={handleConfirmReset}
              >
                Confirm reset
              </Button>
            </div>
          </div>
        ) : null}
      </Card>

      {/* Four Checklist Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
        {RACE_DAY_CHECKLIST_SECTIONS.map((section) => {
          const sectionDone = section.items.filter((item) =>
            completedSet.has(item.id),
          ).length

          return (
            <Card key={section.id} className="flex flex-col gap-4">
              <header className="flex items-start justify-between gap-3 pb-3 border-b border-border">
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-caption font-bold text-primary">
                      {section.code}.
                    </span>
                    <h4 className="text-title-md text-text-primary">
                      {section.title}
                    </h4>
                  </div>
                  <p className="text-caption text-text-secondary">
                    {section.subtitle}
                  </p>
                </div>
                <Badge
                  variant={
                    sectionDone === section.items.length ? 'success' : 'neutral'
                  }
                  className="tabular-nums shrink-0"
                >
                  {sectionDone} / {section.items.length}
                </Badge>
              </header>

              <ul className="flex flex-col gap-1.5">
                {section.items.map((item) => {
                  const isChecked = completedSet.has(item.id)
                  return (
                    <li key={item.id}>
                      <label className="flex items-center gap-3 min-h-11 px-3 py-2 rounded-md border border-transparent hover:bg-surface-secondary hover:border-border transition-colors duration-120 ease-state-change">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => handleToggleItem(item.id)}
                          className="w-4 h-4 rounded-sm accent-primary bg-surface-secondary border-border shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        />
                        <span
                          className={[
                            'text-body-md transition-colors',
                            isChecked
                              ? 'text-text-secondary line-through'
                              : 'text-text-primary',
                          ].join(' ')}
                        >
                          {item.label}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
