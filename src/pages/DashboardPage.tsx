import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Compass,
  Footprints,
  Moon,
  Pencil,
  Target,
  Zap,
} from 'lucide-react'
import { Badge } from '../components/common/Badge'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import { getNavItemById } from '../constants/navigation'
import {
  SAMPLE_GOAL_PRESETS,
  SAMPLE_QUICK_ACCESS,
  SAMPLE_RECENT_ACTIVITIES,
  SAMPLE_RUNNING_INSIGHTS,
  SAMPLE_UPCOMING_SESSION,
  SAMPLE_WEEKLY_STATS,
  type SampleGoalPreset,
  type SampleInsightItem,
  type SampleWeeklyStat,
} from '../constants/sampleDashboardData'
import type { NavRouteId } from '../types/navigation'

export interface DashboardPageProps {
  onNavigate: (route: NavRouteId) => void
}

function renderStatIcon(id: SampleWeeklyStat['id']) {
  switch (id) {
    case 'distance':
      return <Footprints className="w-4 h-4 text-text-secondary" aria-hidden="true" />
    case 'sessions':
      return <Activity className="w-4 h-4 text-text-secondary" aria-hidden="true" />
    case 'completed':
      return <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
    case 'goal':
      return <Target className="w-4 h-4 text-primary" aria-hidden="true" />
  }
}

function renderInsightIcon(tone: SampleInsightItem['tone']) {
  switch (tone) {
    case 'primary':
      return <Compass className="w-4 h-4 text-primary shrink-0 mt-1" aria-hidden="true" />
    case 'warning':
      return <Zap className="w-4 h-4 text-warning shrink-0 mt-1" aria-hidden="true" />
    case 'success':
      return <Moon className="w-4 h-4 text-success shrink-0 mt-1" aria-hidden="true" />
  }
}

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [selectedGoal, setSelectedGoal] = useState<SampleGoalPreset>(
    SAMPLE_GOAL_PRESETS[0],
  )
  const [isEditingGoal, setIsEditingGoal] = useState(false)

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      {/* A. Welcome Header */}
      <PageHeader
        title="RUN SMARTER. FINISH STRONGER."
        description="Build your running strategy with data-driven pace planning."
        actions={
          <span className="text-caption text-text-secondary">
            Sample training data · Offline preview
          </span>
        }
      />

      {/* B. My Running Goal Card */}
      <section aria-labelledby="goal-heading">
        <Card className="flex flex-col gap-6">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <h3 id="goal-heading" className="text-title-lg text-text-primary">
                My Running Goal
              </h3>
              <Badge variant="primary" role="status">
                {selectedGoal.badge}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-caption text-text-secondary">
                Editable example goal
              </span>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Pencil className="w-3.5 h-3.5" />}
                aria-expanded={isEditingGoal}
                onClick={() => setIsEditingGoal((prev) => !prev)}
              >
                {isEditingGoal ? 'Done' : 'Edit goal'}
              </Button>
            </div>
          </header>

          {isEditingGoal ? (
            <div
              role="region"
              aria-label="Choose example running goal preset"
              className="p-4 rounded-md bg-surface-secondary border border-border flex flex-col gap-3"
            >
              <p className="text-caption text-text-secondary">
                Switch between illustrative sample race targets (custom pace calculation arrives in the next phase):
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {SAMPLE_GOAL_PRESETS.map((preset) => {
                  const isActive = preset.id === selectedGoal.id
                  return (
                    <Button
                      key={preset.id}
                      variant={isActive ? 'primary' : 'ghost'}
                      size="sm"
                      onClick={() => setSelectedGoal(preset)}
                    >
                      {preset.raceDistance}
                    </Button>
                  )
                })}
              </div>
            </div>
          ) : null}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-border">
            <div className="flex flex-col gap-1">
              <span className="text-caption text-text-secondary">
                Race Distance
              </span>
              <p className="text-headline-md text-text-primary tabular-nums">
                {selectedGoal.raceDistance}
              </p>
            </div>

            <div className="flex flex-col gap-1 md:border-l md:border-border md:pl-6">
              <span className="text-caption text-text-secondary">
                Target Finish Time
              </span>
              <p className="text-display-lg-mobile lg:text-display-lg text-text-primary tabular-nums">
                {selectedGoal.targetFinishTime}
              </p>
            </div>

            <div className="flex flex-col gap-1 md:border-l md:border-border md:pl-6">
              <span className="text-caption text-text-secondary">
                Required Average Pace
              </span>
              <p className="text-display-lg-mobile lg:text-display-lg text-primary tabular-nums">
                {selectedGoal.requiredAveragePace}{' '}
                <span className="text-title-md text-text-secondary font-normal">
                  min/km
                </span>
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* C. Quick Access Cards (All 6 Core Features) */}
      <section aria-labelledby="quick-access-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="quick-access-heading" className="text-title-lg text-text-primary">
            Quick Access
          </h3>
          <span className="text-caption text-text-secondary">
            Core strategy &amp; planning tools
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {SAMPLE_QUICK_ACCESS.map((item) => {
            const navItem = getNavItemById(item.route)
            const Icon = navItem.icon

            return (
              <a
                key={item.route}
                href={navItem.path}
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate(item.route)
                }}
                className="h-full bg-surface border border-border rounded-lg p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-120 ease-state-change hover:bg-surface-secondary hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="w-10 h-10 rounded-md bg-surface-secondary border border-border flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-title-md text-text-primary">
                    {item.title}
                  </h4>
                  <p className="text-body-md text-text-secondary text-pretty">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-primary text-label-md">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </a>
            )
          })}
        </div>
      </section>

      {/* D. Weekly Training Overview */}
      <section aria-labelledby="weekly-overview-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="weekly-overview-heading" className="text-title-lg text-text-primary">
            Weekly Training Overview
          </h3>
          <span className="text-caption text-text-secondary">
            Illustrative sample data
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {SAMPLE_WEEKLY_STATS.map((stat) => (
            <Card
              key={stat.id}
              className="h-full flex flex-col justify-between gap-3"
            >
              <header className="flex items-center justify-between gap-2">
                <span className="text-caption text-text-secondary">
                  {stat.label}
                </span>
                {renderStatIcon(stat.id)}
              </header>

              {typeof stat.progressPercent === 'number' ? (
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-headline-md text-primary tabular-nums">
                      {stat.value}
                    </p>
                    <span className="text-caption text-text-secondary tabular-nums">
                      {stat.note}
                    </span>
                  </div>
                  <div
                    className="w-full h-2 rounded-full bg-surface-secondary overflow-hidden"
                    role="progressbar"
                    aria-valuenow={stat.progressPercent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Weekly training goal progress"
                  >
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${stat.progressPercent}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-headline-md text-text-primary tabular-nums">
                    {stat.value}{' '}
                    {stat.unit ? (
                      <span className="text-body-md text-text-secondary font-normal">
                        {stat.unit}
                      </span>
                    ) : null}
                  </p>
                  <p
                    className={[
                      'text-caption mt-1',
                      stat.noteTone === 'success'
                        ? 'text-success'
                        : 'text-text-secondary',
                    ].join(' ')}
                  >
                    {stat.note}
                  </p>
                </div>
              )}
            </Card>
          ))}
        </div>
      </section>

      {/* E. Upcoming Training & F. Running Insights */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* E. Upcoming Training */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <h3 className="text-title-lg text-text-primary">Upcoming Training</h3>

          <Card className="flex-1 flex flex-col justify-between gap-6">
            <header className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span className="text-caption text-text-secondary">
                  {SAMPLE_UPCOMING_SESSION.eyebrow}
                </span>
                <h4 className="text-title-lg text-text-primary">
                  {SAMPLE_UPCOMING_SESSION.title}
                </h4>
              </div>
              <Badge variant="warning" role="status">
                {SAMPLE_UPCOMING_SESSION.status}
              </Badge>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-md bg-surface-secondary border border-border">
              <div className="flex flex-col gap-1">
                <span className="text-caption text-text-secondary">
                  Scheduled Day
                </span>
                <span className="text-label-lg text-text-primary">
                  {SAMPLE_UPCOMING_SESSION.day}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-caption text-text-secondary">
                  Target Distance
                </span>
                <span className="text-label-lg text-text-primary tabular-nums">
                  {SAMPLE_UPCOMING_SESSION.distance}
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-caption text-text-secondary">
                  Target Pace
                </span>
                <span className="text-label-lg text-primary tabular-nums">
                  {SAMPLE_UPCOMING_SESSION.pace}
                </span>
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
              <span className="text-caption text-text-secondary">
                {SAMPLE_UPCOMING_SESSION.structure}
              </span>
              <a
                href="/training-planner"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate('training-planner')
                }}
                className="inline-flex items-center gap-1.5 text-primary text-label-lg hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                <span>Open planner</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </footer>
          </Card>
        </div>

        {/* F. Running Insights */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h3 className="text-title-lg text-text-primary">Running Insights</h3>

          <Card className="flex-1 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-4">
              {SAMPLE_RUNNING_INSIGHTS.map((insight, index) => (
                <div
                  key={insight.id}
                  className={[
                    'flex items-start gap-2.5',
                    index > 0 ? 'pt-4 border-t border-border' : '',
                  ].join(' ')}
                >
                  {renderInsightIcon(insight.tone)}
                  <p className="text-body-md text-text-primary text-pretty">
                    {insight.text}
                  </p>
                </div>
              ))}
            </div>

            <footer className="pt-3 border-t border-border flex items-center justify-between gap-2">
              <span className="text-caption text-text-secondary">
                Coach pacing notes
              </span>
              <a
                href="/running-guide"
                onClick={(event) => {
                  event.preventDefault()
                  onNavigate('running-guide')
                }}
                className="text-primary text-label-md hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
              >
                Read guide
              </a>
            </footer>
          </Card>
        </div>
      </section>

      {/* G. Recent Training Activity */}
      <section aria-labelledby="recent-activity-heading" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="recent-activity-heading" className="text-title-lg text-text-primary">
            Recent Training Activity
          </h3>
          <span className="text-caption text-text-secondary">
            Sample log · No external GPS or device connected
          </span>
        </div>

        <Card padding="none" className="divide-y divide-border overflow-hidden">
          {SAMPLE_RECENT_ACTIVITIES.map((activity) => (
            <div
              key={activity.id}
              className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-start sm:items-center tabular-nums"
            >
              <div className="sm:col-span-3">
                <p className="text-label-lg text-text-primary">{activity.day}</p>
                <span className="text-caption text-text-secondary">
                  {activity.sessionType}
                </span>
              </div>
              <div className="sm:col-span-4">
                <p className="text-title-md text-text-primary">{activity.title}</p>
              </div>
              <div className="sm:col-span-2 flex sm:block items-center gap-3">
                <span className="text-label-lg text-text-primary">
                  {activity.distance}
                </span>
                <span className="text-label-lg text-text-secondary sm:hidden">
                  {activity.pace}
                </span>
              </div>
              <div className="hidden sm:block sm:col-span-2">
                <span className="text-label-lg text-text-secondary">
                  {activity.pace}
                </span>
              </div>
              <div className="sm:col-span-1 sm:text-right">
                <Badge variant="success">{activity.status}</Badge>
              </div>
            </div>
          ))}
        </Card>
      </section>
    </div>
  )
}
