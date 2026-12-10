# STRARUN

**Strategy of Running** — *RUN SMARTER. FINISH STRONGER.*

STRARUN is a responsive running companion web application designed to help distance runners plan race pacing, simulate split strategies, estimate training pace zones, build progressive training plans, and prepare methodically for race day.

## Features

1. **Dashboard**: Central overview with an editable sample race goal, quick access to all six strategy modules, weekly training overview, upcoming session summary, coach pacing notes, and recent sample activity.
2. **Pace Predictor**: Full-precision race pace and split calculator supporting 5K, 10K, Half Marathon (21.1 km), Full Marathon (42.195 km), and custom distances, kilometer/mile conversion, partial final splits, clipboard copy, and CSV export.
3. **Race Strategy Simulator**: Compare normalized Even Split, Negative Split, and Positive Split pacing profiles with adjustable pace variation (5–60 sec/km) and transition point (30%–70%), an interactive SVG pace progression chart, and exportable split tables.
4. **Training Zone Generator**: Estimates Recovery, Easy, Aerobic/Long, and Tempo training pace ranges from a reference race pace, paired with manual interval pace configuration, expandable workout structures, unit switching, clipboard copy, and CSV export.
5. **Training Planner**: Deterministic multi-week training plan generator with Base Building, Development, Peak, and Taper phases, periodic recovery weeks, interactive weekly calendar, workout completion/edit/skip modal with actual workout logging, and `localStorage` persistence.
6. **Running Guide**: Searchable, filterable educational hub covering seven categories (Race Strategy, Tempo & Training, Hydration & Nutrition, Energy Gels, Running Technique, Injury Prevention, Race Preparation) with 14 original articles and related-article navigation.
7. **Race Day Checklist**: Interactive 4-stage preparation checklist (Day Before Race H-1, Race Morning, During Race, After Race) with completion progress tracking, confirmation reset, Mark All Complete, and `localStorage` persistence.

## Technology Stack

- **React** (`^19.3.1`)
- **TypeScript** (`~7.0.2`)
- **Vite** (`^8.4.0`)
- **Tailwind CSS v4** (`^4.3.5`, `@tailwindcss/vite`)
- **Lucide React** (`^1.89.0`)
- **Vitest** + **React Testing Library** (unit and integration testing)
- **Browser `localStorage`** (client-side persistence for Training Planner and Race Day Checklist)
- **GitHub** & **Vercel** (source hosting and deployment target)

## Installation

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/strarun.git
```

2. Enter the project directory:

```bash
cd strarun
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

## Available Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Run TypeScript type-checking (`tsc -b`) and build for production
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run `oxlint` static analysis
- `npm run test` — Run unit and integration tests with Vitest

## Project Structure

```text
strarun/
├── public/
│   └── images/
│       └── hero-runner.jpg
├── src/
│   ├── components/
│   │   ├── common/            # Button, Card, Badge, Input, PageHeader
│   │   ├── layout/            # AppLayout, Sidebar, Header, MobileNavigation, BrandLogo
│   │   ├── pace-predictor/    # DistanceSelector, TargetTimeInput, UnitSelector, PaceSummary, SplitTable
│   │   ├── race-strategy/     # StrategySelector, StrategyConfiguration, StrategyComparison, PaceProgressionChart, StrategySplitTable
│   │   ├── training-zones/    # RacePerformanceInput, IntervalPaceInput, TrainingZoneCard, TrainingZoneList, WorkoutStructure
│   │   ├── training-planner/  # TrainingPlanSetupForm, PlanSummaryCards, WeeklyCalendar, WorkoutDetailModal
│   │   └── running-guide/     # ArticleSearchAndFilter, ArticleCard, ArticleDetailView, RaceDayChecklist, CategoryIcon
│   ├── constants/             # Navigation, sample dashboard data, articles, checklist items
│   ├── pages/                 # LandingPage, DashboardPage, PacePredictor, RaceStrategy, TrainingZones, TrainingPlanner, RunningGuide, UpcomingModulePage, NotFoundPage
│   ├── styles/                # index.css (Tailwind CSS v4 @theme design tokens)
│   ├── test/                  # Vitest setup
│   ├── types/                 # TypeScript interfaces for all modules
│   ├── utils/                 # Pace, strategy, zone, plan generator, storage, and formatting utilities + unit tests
│   ├── App.tsx
│   ├── App.integration.test.tsx
│   └── main.tsx
├── stitch-references/         # Local Google Stitch visual reference files
├── DESIGN.md                  # STRARUN design system specification
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

## Important Notes

- **No Backend or External Integrations**: STRARUN runs entirely in the browser with no backend server, database, GPS tracking, or third-party platform (Strava/Garmin) integration.
- **Local Persistence**: Training Planner schedules/logs (`strarun.trainingPlanner.v1`) and Race Day Checklist progress (`strarun.raceDayChecklist.v1`) are stored locally in your browser's `localStorage`.
- **Estimated Pace Guidance**: Training pace zones and strategy split profiles are mathematical estimates for planning purposes, not physiological or medical measurements.
- **Adaptable Training Plans**: Generated training plans are structured guidelines that runners should adjust to their personal recovery, experience, and health.
