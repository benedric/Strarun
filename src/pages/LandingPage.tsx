import { useEffect, useState } from 'react'
import {
  BookOpen,
  CalendarDays,
  Flag,
  Gauge,
  HeartPulse,
  Menu,
  Route,
  X,
} from 'lucide-react'
import { Badge } from '../components/common/Badge'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { BrandLogo } from '../components/layout/BrandLogo'
import type { AppRouteId, NavRouteId } from '../types/navigation'

export interface LandingPageProps {
  onNavigate: (route: AppRouteId) => void
}

interface FeatureItem {
  id: string
  route: NavRouteId
  title: string
  description: string
  icon: typeof Gauge
  featured?: boolean
  tag: string
}

const FEATURES: readonly FeatureItem[] = [
  {
    id: 'pace-predictor',
    route: 'pace-predictor',
    title: 'Pace Predictor',
    description:
      'Translate your target race distance and finish time into kilometer checkpoints and structured pacing benchmarks.',
    icon: Gauge,
    featured: true,
    tag: 'Core Calculator',
  },
  {
    id: 'race-strategy',
    route: 'race-strategy',
    title: 'Race Strategy Simulator',
    description:
      'Compare Even Split and Negative Split pacing profiles before race day so you hold steady early and finish strong.',
    icon: Route,
    featured: true,
    tag: 'Split Telemetry',
  },
  {
    id: 'training-zones',
    route: 'training-zones',
    title: 'Training Zones',
    description:
      'Structure recovery, aerobic base, threshold tempo, and VO2 max intervals across five clear pace zones.',
    icon: HeartPulse,
    tag: '5-Zone Matrix',
  },
  {
    id: 'training-planner',
    route: 'training-planner',
    title: 'Training Planner',
    description:
      'Organize weekly mileage, key workout days, and recovery sessions into a readable weekly build schedule.',
    icon: CalendarDays,
    tag: 'Weekly Build',
  },
  {
    id: 'running-guide',
    route: 'running-guide',
    title: 'Running Guide',
    description:
      'Reference practical pacing fundamentals, cadence cues, and recovery principles written for road runners.',
    icon: BookOpen,
    tag: 'Field Notes',
  },
  {
    id: 'race-day-prep',
    route: 'race-strategy',
    title: 'Race Day Preparation',
    description:
      'Review taper structure, kilometer checkpoints, and pacing execution cues ahead of your target start line.',
    icon: Flag,
    tag: 'Race Readiness',
  },
] as const

const WORKFLOW_STEPS = [
  {
    step: '01',
    phase: 'GOAL',
    title: 'Set your running goal',
    description:
      'Choose your target race distance and finish time so every workout and checkpoint aligns to one clear objective.',
  },
  {
    step: '02',
    phase: 'STRATEGY',
    title: 'Build your training strategy',
    description:
      'Map out your weekly running sessions, aerobic zones, and negative or even split pacing plan.',
  },
  {
    step: '03',
    phase: 'RACE DAY',
    title: 'Prepare and perform on race day',
    description:
      'Follow disciplined kilometer splits and taper checklists to run controlled early and close with confidence.',
  },
] as const

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (!mobileMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileMenuOpen])

  const handleOpenRoute = (route: AppRouteId) => {
    setMobileMenuOpen(false)
    onNavigate(route)
  }

  const flagshipFeatures = FEATURES.filter((item) => item.featured)
  const secondaryFeatures = FEATURES.filter((item) => !item.featured)

  return (
    <div className="min-h-screen bg-background text-text-primary flex flex-col">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-on-primary focus:text-label-lg"
      >
        Skip to main content
      </a>

      {/* Public Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <BrandLogo onSelect={() => handleOpenRoute('landing')} />

          <nav
            aria-label="Primary landing navigation"
            className="hidden md:flex items-center gap-6"
          >
            <a
              href="#features"
              className="text-label-lg text-text-secondary hover:text-text-primary transition-colors duration-120 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-0.5"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-label-lg text-text-secondary hover:text-text-primary transition-colors duration-120 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-0.5"
            >
              How It Works
            </a>
            <a
              href="/dashboard"
              onClick={(event) => {
                event.preventDefault()
                handleOpenRoute('dashboard')
              }}
              className="text-label-lg text-text-secondary hover:text-text-primary transition-colors duration-120 ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 py-0.5"
            >
              Dashboard
            </a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="md"
              onClick={() => handleOpenRoute('dashboard')}
            >
              Sign In
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => handleOpenRoute('dashboard')}
            >
              Open Dashboard
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-landing-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md bg-surface border border-border text-text-primary hover:bg-surface-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {mobileMenuOpen ? (
          <div
            id="mobile-landing-menu"
            className="md:hidden border-t border-border bg-surface px-4 py-4 flex flex-col gap-3"
          >
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 py-2 rounded-md text-label-lg text-text-secondary hover:text-text-primary hover:bg-surface-secondary flex items-center"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 px-3 py-2 rounded-md text-label-lg text-text-secondary hover:text-text-primary hover:bg-surface-secondary flex items-center"
            >
              How It Works
            </a>
            <div className="pt-2 border-t border-border flex flex-col gap-2">
              <Button
                variant="secondary"
                size="md"
                fullWidth
                onClick={() => handleOpenRoute('dashboard')}
              >
                Sign In
              </Button>
              <Button
                variant="primary"
                size="md"
                fullWidth
                onClick={() => handleOpenRoute('dashboard')}
              >
                Open Dashboard
              </Button>
            </div>
          </div>
        ) : null}
      </header>

      <main id="landing-main" className="flex-1">
        {/* Hero Section */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-border"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <p className="text-label-lg text-primary tracking-tight">
                  Your Running Strategy Starts Here.
                </p>
                <h1
                  id="hero-heading"
                  className="text-[36px] leading-[42px] sm:text-[48px] sm:leading-[54px] lg:text-[56px] lg:leading-[62px] font-bold tracking-[-1.25px] text-text-primary"
                >
                  RUN SMARTER.
                  <br />
                  FINISH STRONGER.
                </h1>
                <p className="text-body-lg text-text-secondary max-w-xl">
                  STRARUN helps road and marathon runners plan race pace, structure
                  aerobic and threshold training zones, and prepare disciplined
                  kilometer splits for race day.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => handleOpenRoute('dashboard')}
                >
                  Open Dashboard
                </Button>
                <a
                  href="#features"
                  className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-md bg-surface-secondary text-text-primary border border-border text-label-lg transition-colors duration-120 ease-state-change hover:border-primary/50 hover:bg-surface-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  Explore Features
                </a>
              </div>
            </div>

            {/* Hero Running Photograph */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-lg border border-border bg-surface aspect-[16/10]">
                <img
                  src="/images/hero-runner.jpg"
                  alt="Runner in motion on an outdoor road representing disciplined race pacing"
                  width={1200}
                  height={750}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/65 via-background/15 to-transparent"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section
          id="features"
          aria-labelledby="features-heading"
          className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex flex-col gap-10"
        >
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2
              id="features-heading"
              className="text-headline-lg-mobile md:text-headline-lg text-text-primary tracking-tight"
            >
              Six Tools Built Around Race Execution
            </h2>
            <p className="text-body-lg text-text-secondary">
              Every module focuses on clear pacing numbers, structured training
              intensity, and practical race-week preparation.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {/* Flagship 2-column row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
              {flagshipFeatures.map((feature) => {
                const Icon = feature.icon
                return (
                  <Card
                    key={feature.id}
                    variant="highlighted"
                    className="flex flex-col justify-between gap-6"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-3">
                        <span className="w-11 h-11 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <Badge variant="primary">{feature.tag}</Badge>
                      </div>
                      <h3 className="text-title-lg text-text-primary">
                        {feature.title}
                      </h3>
                      <p className="text-body-md text-text-secondary">
                        {feature.description}
                      </p>
                    </div>
                    <div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleOpenRoute(feature.route)}
                      >
                        Open {feature.title}
                      </Button>
                    </div>
                  </Card>
                )
              })}
            </div>

            {/* Remaining 4 core modules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
              {secondaryFeatures.map((feature) => {
                const Icon = feature.icon
                return (
                  <Card
                    key={feature.id}
                    variant="interactive"
                    padding="md"
                    className="flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="w-10 h-10 rounded-md bg-surface-secondary border border-border text-primary flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <Badge variant="neutral">{feature.tag}</Badge>
                      </div>
                      <h3 className="text-title-md text-text-primary">
                        {feature.title}
                      </h3>
                      <p className="text-body-md text-text-secondary">
                        {feature.description}
                      </p>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => handleOpenRoute(feature.route)}
                        className="text-label-md text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                      >
                        Open module
                      </button>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section (Editorial Split Track) */}
        <section
          id="how-it-works"
          aria-labelledby="workflow-heading"
          className="border-y border-border bg-surface/40"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 flex flex-col gap-10">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h2
                id="workflow-heading"
                className="text-headline-lg-mobile md:text-headline-lg text-text-primary tracking-tight"
              >
                From Target Time to Start Line
              </h2>
              <p className="text-body-lg text-text-secondary">
                A structured three-part workflow designed to keep training
                consistent and race pacing disciplined.
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {WORKFLOW_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="pt-5 border-t border-border flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between gap-2 tabular-nums">
                    <span className="font-mono text-title-lg text-primary font-bold">
                      {item.step}
                    </span>
                    <span className="text-caption text-text-secondary">
                      {item.phase}
                    </span>
                  </div>
                  <h3 className="text-title-lg text-text-primary">
                    {item.title}
                  </h3>
                  <p className="text-body-md text-text-secondary">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Final CTA Section */}
        <section
          aria-labelledby="final-cta-heading"
          className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20"
        >
          <Card
            as="div"
            variant="highlighted"
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-6 sm:p-10"
          >
            <div className="flex flex-col gap-2 max-w-xl">
              <h2
                id="final-cta-heading"
                className="text-headline-md sm:text-headline-lg-mobile text-text-primary tracking-tight"
              >
                Ready to map out your next race?
              </h2>
              <p className="text-body-lg text-text-secondary">
                Open the STRARUN dashboard to review your target goal layout,
                weekly overview, and strategy modules.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                variant="primary"
                size="lg"
                onClick={() => handleOpenRoute('dashboard')}
              >
                Open Dashboard
              </Button>
            </div>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2">
              <BrandLogo onSelect={() => handleOpenRoute('landing')} />
              <p className="text-caption text-text-secondary">
                RUN SMARTER. FINISH STRONGER.
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-body-md text-text-secondary"
            >
              <a
                href="#features"
                className="hover:text-text-primary transition-colors duration-120 ease-state-change"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="hover:text-text-primary transition-colors duration-120 ease-state-change"
              >
                How It Works
              </a>
              <a
                href="/dashboard"
                onClick={(event) => {
                  event.preventDefault()
                  handleOpenRoute('dashboard')
                }}
                className="hover:text-text-primary transition-colors duration-120 ease-state-change"
              >
                Dashboard
              </a>
              <a
                href="/pace-predictor"
                onClick={(event) => {
                  event.preventDefault()
                  handleOpenRoute('pace-predictor')
                }}
                className="hover:text-text-primary transition-colors duration-120 ease-state-change"
              >
                Pace Predictor
              </a>
              <a
                href="/race-strategy"
                onClick={(event) => {
                  event.preventDefault()
                  handleOpenRoute('race-strategy')
                }}
                className="hover:text-text-primary transition-colors duration-120 ease-state-change"
              >
                Race Strategy
              </a>
              <a
                href="/training-zones"
                onClick={(event) => {
                  event.preventDefault()
                  handleOpenRoute('training-zones')
                }}
                className="hover:text-text-primary transition-colors duration-120 ease-state-change"
              >
                Training Zones
              </a>
            </nav>
          </div>

          <div className="pt-6 border-t border-border flex flex-wrap items-center justify-between gap-2 text-caption text-text-secondary">
            <p>&copy; 2026 STRARUN. Strategy of Running.</p>
            <p>Built for structured running strategy and race preparation.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
