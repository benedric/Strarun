export type ArticleCategoryId =
  | 'race-strategy'
  | 'tempo-training'
  | 'hydration-nutrition'
  | 'energy-gels'
  | 'running-technique'
  | 'injury-prevention'
  | 'race-preparation'

export interface ArticleCategory {
  id: ArticleCategoryId
  name: string
  description: string
  badgeVariant: 'primary' | 'success' | 'warning' | 'danger' | 'neutral'
}

export interface ArticleSection {
  heading: string
  paragraphs: readonly string[]
}

export interface GuideArticle {
  id: string
  title: string
  category: ArticleCategoryId
  shortDescription: string
  readingTimeMinutes: number
  featured?: boolean
  sections: readonly ArticleSection[]
  keyTakeaways: readonly string[]
  safetyNote?: string
}

export type ChecklistSectionId =
  | 'day-before'
  | 'race-morning'
  | 'during-race'
  | 'after-race'

export interface ChecklistItem {
  id: string
  label: string
}

export interface ChecklistSection {
  id: ChecklistSectionId
  code: string
  title: string
  subtitle: string
  items: readonly ChecklistItem[]
}
