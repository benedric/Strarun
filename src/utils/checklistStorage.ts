import { ALL_CHECKLIST_ITEM_IDS } from '../constants/raceDayChecklist'

export const CHECKLIST_STORAGE_KEY = 'strarun.raceDayChecklist.v1'

const VALID_ID_SET = new Set<string>(ALL_CHECKLIST_ITEM_IDS)

/**
 * Safely parses a raw JSON string into a deduplicated list of valid checklist item IDs.
 * Returns an empty array when input is null, empty, invalid JSON, or wrong shape.
 */
export function parseStoredChecklistIds(raw: string | null): string[] {
  if (!raw || raw.trim() === '') {
    return []
  }

  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    const validUnique = new Set<string>()
    for (const entry of parsed) {
      if (typeof entry === 'string' && VALID_ID_SET.has(entry)) {
        validUnique.add(entry)
      }
    }

    return Array.from(validUnique)
  } catch {
    return []
  }
}

export function loadChecklistCompletedIds(): string[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return []
    }
    const raw = window.localStorage.getItem(CHECKLIST_STORAGE_KEY)
    return parseStoredChecklistIds(raw)
  } catch {
    return []
  }
}

export function saveChecklistCompletedIds(ids: readonly string[]): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false
    }
    const sanitized = Array.from(
      new Set(ids.filter((id) => VALID_ID_SET.has(id))),
    )
    window.localStorage.setItem(
      CHECKLIST_STORAGE_KEY,
      JSON.stringify(sanitized),
    )
    return true
  } catch {
    return false
  }
}

export function clearChecklistStorage(): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return false
    }
    window.localStorage.removeItem(CHECKLIST_STORAGE_KEY)
    return true
  } catch {
    return false
  }
}

export function calculateChecklistPercentage(
  completedCount: number,
  totalCount: number,
): number {
  if (totalCount <= 0) return 0
  const clamped = Math.max(0, Math.min(completedCount, totalCount))
  return Math.round((clamped / totalCount) * 100)
}
