import type { ChecklistSection } from '../types/runningGuide'

export const RACE_DAY_CHECKLIST_SECTIONS: readonly ChecklistSection[] = [
  {
    id: 'day-before',
    code: 'A',
    title: 'Day Before Race (H-1)',
    subtitle: 'Finalize gear, logistics, and rest before race morning.',
    items: [
      { id: 'h1-shoes', label: 'Prepare running shoes.' },
      { id: 'h1-outfit', label: 'Prepare running outfit.' },
      { id: 'h1-bib', label: 'Prepare race bib and safety pins.' },
      { id: 'h1-kit', label: 'Check race kit.' },
      { id: 'h1-hydration', label: 'Prepare hydration.' },
      { id: 'h1-essentials', label: 'Prepare personal essentials.' },
      { id: 'h1-venue', label: 'Check race venue and transportation.' },
      { id: 'h1-rest', label: 'Get enough rest.' },
    ],
  },
  {
    id: 'race-morning',
    code: 'B',
    title: 'Race Morning',
    subtitle: 'Follow your familiar pre-race routine without rushing.',
    items: [
      { id: 'rm-wake', label: 'Wake up early.' },
      { id: 'rm-meal', label: 'Eat familiar pre-race meal.' },
      { id: 'rm-weather', label: 'Check weather conditions.' },
      { id: 'rm-sunscreen', label: 'Apply sunscreen if needed.' },
      { id: 'rm-outfit', label: 'Wear running outfit.' },
      { id: 'rm-bib', label: 'Attach race bib.' },
      { id: 'rm-warmup', label: 'Complete warm-up.' },
      { id: 'rm-restroom', label: 'Visit restroom before starting.' },
    ],
  },
  {
    id: 'during-race',
    code: 'C',
    title: 'During Race',
    subtitle: 'Execute your pacing and practiced fueling discipline.',
    items: [
      { id: 'dr-controlled-start', label: 'Start at a controlled pace.' },
      { id: 'dr-strategy', label: 'Follow planned race strategy.' },
      { id: 'dr-effort', label: 'Monitor effort and body condition.' },
      { id: 'dr-hydrate', label: 'Hydrate according to personal needs.' },
      {
        id: 'dr-gels',
        label: 'Use energy gels according to practiced fueling plan.',
      },
      { id: 'dr-no-surge', label: 'Avoid sudden pace increases.' },
    ],
  },
  {
    id: 'after-race',
    code: 'D',
    title: 'After Race',
    subtitle: 'Cool down smoothly and start recovery after crossing the line.',
    items: [
      { id: 'ar-cooldown', label: 'Walk and cool down.' },
      { id: 'ar-rehydrate', label: 'Rehydrate.' },
      { id: 'ar-meal', label: 'Eat recovery meal.' },
      { id: 'ar-clothes', label: 'Change into comfortable clothing.' },
      { id: 'ar-review', label: 'Review race performance.' },
      { id: 'ar-recovery', label: 'Allow adequate recovery.' },
    ],
  },
] as const

export const ALL_CHECKLIST_ITEM_IDS: readonly string[] =
  RACE_DAY_CHECKLIST_SECTIONS.flatMap((section) =>
    section.items.map((item) => item.id),
  )
