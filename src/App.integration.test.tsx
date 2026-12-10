import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'
import { CHECKLIST_STORAGE_KEY } from './utils/checklistStorage'
import { TRAINING_PLAN_STORAGE_KEY } from './utils/trainingPlannerStorage'

describe('STRARUN Application Integration Tests', () => {
  beforeEach(() => {
    window.localStorage.clear()
    window.history.replaceState(null, '', '/')
  })

  it('navigates from Landing Page to Dashboard and renders 404 for unknown routes', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(
      screen.getByRole('heading', { name: /run smarter\.\s*finish stronger\./i }),
    ).toBeInTheDocument()

    const openDashboardButtons = screen.getAllByRole('button', {
      name: /open dashboard/i,
    })
    await user.click(openDashboardButtons[0])

    expect(window.location.pathname).toBe('/dashboard')
    expect(
      screen.getByRole('heading', { level: 1, name: 'Dashboard' }),
    ).toBeInTheDocument()

    // Unknown route -> 404 page
    act(() => {
      window.history.pushState(null, '', '/unknown-strarun-page')
      window.dispatchEvent(new PopStateEvent('popstate'))
    })

    expect(
      screen.getByRole('heading', { name: /route not found/i }),
    ).toBeInTheDocument()
    expect(screen.getByText('/unknown-strarun-page')).toBeInTheDocument()

    await user.click(
      screen.getAllByRole('button', { name: /open dashboard/i })[0],
    )
    expect(window.location.pathname).toBe('/dashboard')
  })

  it('completes Pace Predictor calculation, unit switch, and reset flow', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '/pace-predictor')
    render(<App />)

    await user.click(screen.getByRole('button', { name: /^5k/i }))
    await user.type(screen.getByLabelText('Hours'), '0')
    await user.type(screen.getByLabelText('Minutes'), '30')
    await user.type(screen.getByLabelText('Seconds'), '00')
    await user.click(screen.getByRole('button', { name: /calculate pace/i }))

    expect(screen.getAllByText(/06:00/).length).toBeGreaterThan(0)
    expect(screen.getByText(/5 splits/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /mile \(mi\)/i }))
    expect(screen.getAllByText(/09:39/).length).toBeGreaterThan(0)
    expect(screen.getByText(/4 splits/i)).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /reset/i }))
    expect(
      screen.getByText(/try a sample half marathon target/i),
    ).toBeInTheDocument()
  })

  it('simulates Race Strategy and switches active strategy comparison', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '/race-strategy')
    render(<App />)

    await user.click(
      screen.getByRole('button', { name: /load half marathon example/i }),
    )

    expect(
      screen.getByRole('heading', { name: /strategy comparison/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /negative split split breakdown/i }),
    ).toBeInTheDocument()

    await user.click(screen.getByRole('tab', { name: 'Positive Split' }))
    expect(
      screen.getByRole('heading', { name: /positive split split breakdown/i }),
    ).toBeInTheDocument()
  })

  it('generates Training Zones and supports manual interval pace configuration', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '/training-zones')
    render(<App />)

    await user.click(
      screen.getByRole('button', { name: /load half marathon example/i }),
    )

    expect(
      screen.getAllByText(/estimated training pace guidance/i).length,
    ).toBeGreaterThan(0)
    expect(screen.getByText('Recovery Run')).toBeInTheDocument()
    expect(screen.getByText('Tempo Run')).toBeInTheDocument()
    expect(screen.getByText('Interval Training')).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /fill optional starting estimate/i }),
    )
    expect(screen.getAllByText(/05:21 \/km/i).length).toBeGreaterThanOrEqual(2)
  })

  it('generates Training Plan, marks workout complete, and persists in localStorage', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '/training-planner')
    render(<App />)

    await user.click(
      screen.getByRole('button', { name: /generate training plan/i }),
    )

    expect(
      screen.getByRole('heading', { name: /week 1 schedule/i }),
    ).toBeInTheDocument()
    expect(window.localStorage.getItem(TRAINING_PLAN_STORAGE_KEY)).not.toBeNull()

    const doneButtons = screen.getAllByRole('button', {
      name: /mark .* as completed/i,
    })
    await user.click(doneButtons[0])

    const storedRaw = window.localStorage.getItem(TRAINING_PLAN_STORAGE_KEY)
    expect(storedRaw).toContain('"status":"completed"')

    // Reset requires confirmation
    await user.click(screen.getByRole('button', { name: /reset plan/i }))
    expect(
      screen.getByText(/reset and delete current training plan/i),
    ).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /confirm reset/i }))
    expect(window.localStorage.getItem(TRAINING_PLAN_STORAGE_KEY)).toBeNull()
  })

  it('searches Running Guide articles, opens detail, and persists Race Day Checklist independently', async () => {
    const user = userEvent.setup()
    window.history.replaceState(null, '', '/running-guide')
    render(<App />)

    const searchInput = screen.getByLabelText(/search running guide articles/i)
    await user.type(searchInput, 'Negative Split')
    expect(screen.getByText('Understanding Negative Split Pacing')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /read article/i }))
    expect(
      screen.getByRole('heading', { name: /key takeaways/i }),
    ).toBeInTheDocument()

    await user.click(
      screen.getByRole('button', { name: /back to running guide/i }),
    )

    // Switch to Race Day Checklist tab
    await user.click(screen.getByRole('tab', { name: /race day checklist/i }))
    const checkbox = screen.getByRole('checkbox', {
      name: /prepare running shoes/i,
    })
    await user.click(checkbox)
    expect(checkbox).toBeChecked()

    const checklistStored = window.localStorage.getItem(CHECKLIST_STORAGE_KEY)
    expect(checklistStored).toContain('h1-shoes')

    // Confirm reset dialog works
    await user.click(screen.getByRole('button', { name: /reset checklist/i }))
    const dialog = screen.getByRole('alertdialog')
    await user.click(within(dialog).getByRole('button', { name: /confirm reset/i }))
    expect(window.localStorage.getItem(CHECKLIST_STORAGE_KEY)).toBeNull()
  })
})
