import { beforeEach, describe, expect, it } from 'vitest'
import { ALL_CHECKLIST_ITEM_IDS } from '../constants/raceDayChecklist'
import {
  ARTICLE_CATEGORIES,
  GUIDE_ARTICLES,
} from '../constants/runningGuideArticles'
import {
  calculateChecklistPercentage,
  CHECKLIST_STORAGE_KEY,
  clearChecklistStorage,
  loadChecklistCompletedIds,
  parseStoredChecklistIds,
  saveChecklistCompletedIds,
} from './checklistStorage'
import { filterArticles, getRelatedArticles } from './guideFilter'

describe('checklistStorage & guideFilter', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  it('persists checklist IDs, sanitizes invalid/corrupt payloads, and isolates storage key', () => {
    expect(loadChecklistCompletedIds()).toEqual([])
    expect(saveChecklistCompletedIds(['h1-shoes', 'rm-meal', 'unknown-id'])).toBe(true)
    expect(loadChecklistCompletedIds()).toEqual(['h1-shoes', 'rm-meal'])

    window.localStorage.setItem('strarun.trainingPlanner.v1', '{"keep":true}')
    clearChecklistStorage()
    expect(window.localStorage.getItem(CHECKLIST_STORAGE_KEY)).toBeNull()
    expect(window.localStorage.getItem('strarun.trainingPlanner.v1')).toBe('{"keep":true}')

    expect(parseStoredChecklistIds('{bad-json')).toEqual([])
    expect(parseStoredChecklistIds('{"not":"array"}')).toEqual([])
    expect(calculateChecklistPercentage(14, ALL_CHECKLIST_ITEM_IDS.length)).toBe(50)
  })

  it('filters articles across all 7 categories and combined search queries', () => {
    expect(ARTICLE_CATEGORIES).toHaveLength(7)
    for (const cat of ARTICLE_CATEGORIES) {
      expect(filterArticles(GUIDE_ARTICLES, cat.id, '').length).toBeGreaterThanOrEqual(2)
    }

    const combined = filterArticles(GUIDE_ARTICLES, 'energy-gels', 'long runs')
    expect(combined).toHaveLength(1)
    expect(combined[0].id).toBe('practicing-fueling-during-long-runs')

    const related = getRelatedArticles(GUIDE_ARTICLES, GUIDE_ARTICLES[0], 3)
    expect(related).toHaveLength(3)
    expect(related.every((a) => a.id !== GUIDE_ARTICLES[0].id)).toBe(true)
  })
})
