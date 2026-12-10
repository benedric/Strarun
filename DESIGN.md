# STRARUN Design System Specification

This document captures the visual identity, design tokens, component patterns, layout rules, and responsive behavior extracted from the seven local Google Stitch reference screens in `stitch-references/` (`dashboard.html`, `pace-predictor.html`, `race-strategy.html`, `training-zone.html`, `training-planner.html`, `running-guide.html`, and `settings.html`).

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

---

## 1. Brand Identity

- **Name**: STRARUN
- **Subtitle**: Strategy of Running
- **Tagline**: RUN SMARTER. FINISH STRONGER.
- **Visual Direction**: High-contrast dark athletic telemetry. Deep charcoal canvas (`#101310`) with layered olive-charcoal surfaces (`#1A1F1A`, `#222922`), subtle `1px` structural borders (`#303830`), and a single high-energy electric lime accent (`#C7F464`) reserved for primary actions, active navigation, and key performance metrics.
- **Brand Mark**: `32px x 32px` rounded container (`12px` radius) in Electric Lime (`#C7F464`) holding the geometric stride-bolt mark in Deep Charcoal (`#101310`), paired with the `STRARUN` wordmark (`title-md`, bold) and `Strategy of Running` caption (`caption`, muted).
- **Theme Rationale**: Dark-first surface hierarchy matches the Stitch specification and optimizes readability for runners reviewing splits and workouts in low-light morning or evening conditions.

---

## 2. Color Palette

All hex values below are verified directly against the Stitch Tailwind configuration across all seven screens.

### Core Surfaces & Neutrals

| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| Background | `--color-background` | `#101310` | App canvas, top header background |
| Surface | `--color-surface` | `#1A1F1A` | Primary cards, left sidebar, panels |
| Surface Secondary (Elevated) | `--color-surface-secondary` | `#222922` | Inputs, nested metric tiles, hover fills, secondary buttons |
| Border / Outline | `--color-border` | `#303830` | `1px` card borders, dividers, input borders |
| Outline Variant | `--color-outline-variant` | `#222922` | Subtle internal separators |

### Text Colors

| Token | CSS Variable | Hex | Contrast on `#101310` / `#1A1F1A` | Usage |
|---|---|---|---|---|
| Primary Text | `--color-text-primary` | `#F5F7F2` | > 15:1 / > 14:1 | Headings, body copy, primary metrics |
| Secondary Text | `--color-text-secondary` | `#A0A89D` | > 7.5:1 / > 6.5:1 | Descriptions, captions, inactive nav items, table headers |

### Brand Accent

| Token | CSS Variable | Hex | Usage |
|---|---|---|---|
| Primary (Electric Lime) | `--color-primary` | `#C7F464` | Primary CTAs, active nav text/icon, focal pace metrics, focus rings |
| On Primary | `--color-on-primary` | `#101310` | Text/icons placed on `#C7F464` backgrounds |
| Primary Container | `--color-primary-container` | `#263500` | Soft accent badge fill, avatar highlight fill |
| On Primary Container | `--color-on-primary-container` | `#C7F464` | Text/icons inside primary container badges |

### Semantic Status Colors

| Role | Base | On Base | Container | On Container | Usage |
|---|---|---|---|---|---|
| Success | `#65D69A` | `#002111` | `#003921` | `#88F9BA` | Completed workouts, Zone 2 Aerobic, on-target status |
| Warning | `#F5C451` | `#251A00` | `#3F2E00` | `#FFDF9D` | Scheduled / upcoming sessions, race kick, caution cues |
| Danger | `#F07878` | `#410007` | `#630D16` | `#FFDAD8` | Zone 5 VO2 Max, error states, destructive actions |

---

## 3. Typography System

- **Primary Font Family**: `Inter` (weights `400`, `500`, `600`, `700`), fallback `system-ui, -apple-system, sans-serif`.
- **Monospace Font Family**: `Space Mono` (weights `400`, `700`), fallback `ui-monospace, monospace` (optional for technical telemetry readouts).
- **Numeric Discipline**: All running distances, target times, pace values, heart-rate ranges, and split tables MUST use `tabular-nums` (`font-variant-numeric: tabular-nums`) so digits align cleanly.

### Type Scale (from Stitch References)

| Token | Size | Line Height | Letter Spacing | Weight | Usage |
|---|---|---|---|---|---|
| `display-lg` | `44px` | `52px` | `-1px` | `700` | Hero pace and finish time metrics (desktop) |
| `display-lg-mobile` | `32px` | `38px` | `-0.5px` | `700` | Hero pace and finish time metrics (mobile) |
| `headline-lg` | `36px` | `44px` | `-0.5px` | `700` | Page intro headline (desktop) |
| `headline-lg-mobile` | `28px` | `34px` | `-0.25px` | `700` | Page intro headline (mobile) |
| `headline-md` | `24px` | `32px` | `-0.25px` | `700` | Summary stat numbers, prominent input values |
| `title-lg` | `20px` | `28px` | `0px` | `600` | Top header page title, card section titles |
| `title-md` | `16px` | `24px` | `0px` | `600` | Brand wordmark, card subheadings, row titles |
| `body-lg` | `16px` | `24px` | `0px` | `400` | Page intro subtitle |
| `body-md` | `14px` | `21px` | `0px` | `400` | Standard body text, table cells, descriptions |
| `label-lg` | `14px` | `20px` | `0px` | `600` | Navigation links, buttons, strong cell labels |
| `label-md` | `12px` | `16px` | `0.25px` | `500` | Status badges, small segmented tabs, avatar initials |
| `caption` | `12px` | `16px` | `0px` | `400` | Field labels, helper text, metadata captions |

---

## 4. Spacing System

| Token | Value | Usage |
|---|---|---|
| `gutter-xs` | `4px` | Tight label-to-value gaps, nav item vertical gaps |
| `gutter-sm` | `8px` | Icon-to-label gaps, compact button padding |
| `gutter-md` | `16px` | Card internal grid gaps, input horizontal padding, mobile page padding |
| `gutter-lg` | `24px` | Standard card padding (`p-6`), sidebar padding, grid gaps |
| `gutter-xl` | `32px` | Desktop main container padding and section stack gaps |
| `section` | `40px` | Major vertical section breaks |
| `page-margin` | `24px` | Standard outer content margin |

- **Main Content Container**: `max-w-[1160px] w-full mx-auto` inside the main content area.

---

## 5. Border Radius

Intentional radius hierarchy prevents every element from looking identical:

| Token | Value | Usage |
|---|---|---|
| `radius-sm` | `4px` | Nested tab pills inside segmented controls, chart bars |
| `radius-default` | `8px` | Compact utility elements |
| `radius-md` | `12px` | Buttons, text inputs, selects, navigation items, nested stat tiles, brand icon |
| `radius-lg` | `16px` | Primary cards and surface containers |
| `radius-xl` | `20px` | Modals or elevated overlays |
| `radius-full` | `9999px` | Status badges, avatars, progress bars |

---

## 6. Motion & Transitions

| Token | Duration | Easing | Usage |
|---|---|---|---|
| `state-change` | `120ms` | `ease-out` | Hover, active, focus, and navigation state transitions |
| `surface-enter` | `220ms` | `cubic-bezier(0.2, 0, 0, 1)` | Panel or dialog entry |
| `surface-exit` | `150ms` | `cubic-bezier(0.3, 0, 1, 1)` | Panel or dialog exit |

All non-essential transitions respect `@media (prefers-reduced-motion: reduce)`.

---

## 7. Component Specifications

### Button (`src/components/common/Button.tsx`)
- **Variants**:
  - `primary`: `bg-primary text-on-primary`, hover brightness/opacity shift (`hover:bg-primary/90`), active press feedback.
  - `secondary`: `bg-surface-secondary text-text-primary border border-border`, hover `hover:border-primary/50 hover:bg-surface-secondary/80`.
  - `ghost`: `bg-transparent text-text-secondary`, hover `hover:text-text-primary hover:bg-surface-secondary`.
  - `danger`: `bg-danger-container text-on-danger-container border border-danger/30`, hover `hover:bg-danger/20`.
- **Sizes**:
  - `sm`: `min-h-9 px-3 py-1.5 text-label-md`
  - `md` (default): `min-h-11 px-4 py-2 text-label-lg` (meets 44px mobile tap target)
  - `lg`: `min-h-12 px-6 py-3 text-label-lg`
- **Radius**: `rounded-md` (`12px`).
- **Accessibility**: Native `<button>`, visible `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background`, `disabled:opacity-50 disabled:cursor-not-allowed`.

### Card (`src/components/common/Card.tsx`)
- **Variants**:
  - `default`: `bg-surface border border-border rounded-lg`
  - `elevated`: `bg-surface-secondary border border-border rounded-lg`
  - `highlighted`: `bg-surface border border-primary/50 rounded-lg` (used for active/recommended strategy)
  - `interactive`: `bg-surface border border-border rounded-lg transition-colors duration-state-change hover:bg-surface-secondary hover:border-primary/50`
- **Padding**: `none` (`p-0`), `sm` (`p-4`), `md` (`p-6`, default).

### Badge (`src/components/common/Badge.tsx`)
- **Variants**:
  - `neutral`: `bg-surface-secondary border border-border text-text-secondary`
  - `primary`: `bg-primary-container text-on-primary-container`
  - `success`: `bg-success-container text-on-success-container`
  - `warning`: `bg-warning-container text-on-warning-container`
  - `danger`: `bg-danger-container text-on-danger-container`
- **Shape**: `inline-flex items-center rounded-full px-2.5 py-0.5 text-label-md` (standardized from inconsistent `py-0.5` / `py-1` in Stitch).

### Input (`src/components/common/Input.tsx`)
- Always pairs a visible `<label htmlFor={id}>` (`text-caption text-text-secondary`) with `<input id={id} />`.
- **Styling**: `w-full min-h-11 px-4 py-2 rounded-md bg-surface-secondary border border-border text-text-primary placeholder:text-text-secondary/70 text-body-md transition-colors duration-state-change focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40`.
- **States**: Supports `hint`, `error` (red border + `aria-invalid="true"` + `aria-describedby` message), `tabular` option for numeric metrics, and `disabled`.

### PageHeader (`src/components/common/PageHeader.tsx`)
- Consistent page-level intro block used inside `<main>`:
  - Responsive `<h2>` (`text-headline-lg-mobile md:text-headline-lg text-text-primary tracking-tight`)
  - Optional subtitle (`text-body-md md:text-body-lg text-text-secondary`)
  - Optional right-aligned `actions` slot that wraps cleanly on narrow screens.

---

## 8. Application Shell, Sidebar, Header & Mobile Navigation

### Desktop (`>= 1024px` / `lg`)
- **Left Sidebar (`Sidebar.tsx`)**: Fixed/sticky `w-64` (`256px`), `min-h-screen`, `bg-surface`, `border-r border-border`, `p-6`, flex column with `justify-between`.
  - **Top**: STRARUN brand lockup + primary navigation list (`Dashboard`, `Pace Predictor`, `Race Strategy`, `Training Zones`, `Training Planner`, `Running Guide`).
  - **Active Nav State**: `bg-primary/15 text-primary border border-primary/30`.
  - **Inactive Nav State**: `text-text-secondary border border-transparent hover:text-text-primary hover:bg-surface-secondary`.
  - **Bottom**: Divider (`border-t border-border`), `Settings` link, and Runner Profile summary card (`bg-surface-secondary border border-border rounded-md`).
- **Top Header (`Header.tsx`)**: Sticky `h-16` (`64px`), `bg-background`, `border-b border-border`, `px-8`. Displays current page title (`<h1>`, `title-lg`) on the left and quick action + profile button on the right.
- **Main Content**: `flex-1 min-w-0`, scrollable body with `max-w-[1160px] mx-auto px-8 py-8`.

### Tablet (`768px - 1023px` / `md`) & Mobile (`375px - 767px`)
- **Sidebar**: Hidden below `lg` (`hidden lg:flex`) to preserve full content width and prevent horizontal overflow.
- **Compact Top Header**: `h-14` (`56px`) on mobile, `px-4 sm:px-6`, showing the compact STRARUN brand mark + current page title on the left and a profile/settings button (`min-h-11 min-w-11`) on the right.
- **Bottom Navigation (`MobileNavigation.tsx`)**: Fixed bottom bar (`lg:hidden`) anchored to the viewport bottom with `bg-surface/95 backdrop-blur-sm border-t border-border` and safe-area padding. Displays the 6 primary navigation destinations in a balanced grid with `min-h-12` tap targets, crisp Lucide icons, and concise labels so every primary route is one tap away without horizontal scrolling.
- **Main Content Padding**: `px-4 sm:px-6 py-6 pb-24 lg:pb-8` so content never sits behind the fixed bottom navigation bar.

---

## 9. Responsive Breakpoints

| Breakpoint | Width | Layout Behavior |
|---|---|---|
| Mobile | `375px` (`< 640px`) | Compact top header, single-column stacked cards, fixed bottom navigation bar, full-width inputs and buttons |
| Tablet | `768px` (`md`, `768px - 1023px`) | Compact top header, 2-column card grids where appropriate, fixed bottom navigation bar |
| Desktop | `1440px` (`lg+`, `>= 1024px`) | Persistent `256px` left sidebar, full `64px` top header, multi-column grids inside `1160px` max-width content container |

---

## 10. Inconsistencies Documented Across Stitch References

1. **Desktop-only HTML exports**: All 7 Stitch HTML files hardcode `min-h-[1024px]` and fixed desktop grid columns (`grid-cols-4`, `grid-cols-12`) with no mobile header or bottom navigation. The React shell adapts these into fluid `min-h-screen` and mobile-first responsive layouts.
2. **Filename vs. Route Name**: `stitch-references/training-zone.html` is singular, whereas all navigation links use `Training Zones` (`#training-zones`). Standardized to `Training Zones`.
3. **Focus Indicator Gaps**: `dashboard.html` and `race-strategy.html` include `focus-visible:ring-2 focus-visible:ring-primary` on primary buttons, while the other five screens omit focus-visible utilities. Standardized across all interactive components.
4. **Badge Vertical Padding**: Alternates between `py-gutter-xs` (`4px`) and `py-0.5` (`2px`) across screens. Standardized in `Badge.tsx`.
5. **Input Padding & Touch Target Height**: Alternates between `py-gutter-sm` (`8px`) and `py-gutter-xs` (`4px`). Standardized to `min-h-11` (`44px`) in `Input.tsx` for mobile ergonomics.
6. **Settings Navigation Item**: Present in the sidebar footer of all 7 Stitch screens alongside the 6 core navigation items. Retained in the desktop sidebar footer and accessible from the mobile header profile/settings button.
7. **Placeholder Persona & Em Dashes**: Stitch references include a fictional runner name ("Alex Rivera") and em dashes (`—`) in document titles. Replaced with honest placeholder labels and pipe (`|`) separators in Phase 2.
