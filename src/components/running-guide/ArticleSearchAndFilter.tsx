import { Search, X } from 'lucide-react'
import {
  ARTICLE_CATEGORIES,
  getCategoryById,
} from '../../constants/runningGuideArticles'
import type { ArticleFilterCategory } from '../../utils/guideFilter'
import { Card } from '../common/Card'
import { CategoryIcon } from './CategoryIcon'

export interface ArticleSearchAndFilterProps {
  searchQuery: string
  selectedCategory: ArticleFilterCategory
  totalCount: number
  filteredCount: number
  onSearchChange: (value: string) => void
  onSelectCategory: (category: ArticleFilterCategory) => void
  onClearAll: () => void
}

export function ArticleSearchAndFilter({
  searchQuery,
  selectedCategory,
  totalCount,
  filteredCount,
  onSearchChange,
  onSelectCategory,
  onClearAll,
}: ArticleSearchAndFilterProps) {
  const hasActiveFilter =
    selectedCategory !== 'all' || searchQuery.trim() !== ''
  const activeCategoryMeta =
    selectedCategory !== 'all' ? getCategoryById(selectedCategory) : null

  return (
    <Card as="section" aria-label="Search and filter articles" className="flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xl">
          <label htmlFor="guide-article-search" className="sr-only">
            Search running guide articles
          </label>
          <Search
            className="w-4 h-4 text-text-secondary absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="guide-article-search"
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search articles by title or topic..."
            className="w-full min-h-11 pl-10 pr-10 py-2 rounded-md bg-surface-secondary border border-border text-body-md text-text-primary placeholder:text-text-secondary/70 transition-colors duration-120 ease-state-change focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-md flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 text-caption text-text-secondary tabular-nums">
          <span>
            Showing {filteredCount} of {totalCount} articles
          </span>
          {hasActiveFilter ? (
            <button
              type="button"
              onClick={onClearAll}
              className="text-primary text-label-md hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Article categories"
        className="flex flex-wrap items-center gap-2 pt-2 border-t border-border"
      >
        <button
          type="button"
          aria-pressed={selectedCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={[
            'inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-md border text-label-md transition-colors duration-120 ease-state-change',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
            selectedCategory === 'all'
              ? 'bg-primary text-on-primary border-primary font-semibold'
              : 'bg-surface-secondary border-border text-text-secondary hover:text-text-primary hover:border-primary/40',
          ].join(' ')}
        >
          All Articles
        </button>

        {ARTICLE_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category.id
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(category.id)}
              className={[
                'inline-flex items-center gap-1.5 min-h-9 px-3 py-1.5 rounded-md border text-label-md transition-colors duration-120 ease-state-change',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                isSelected
                  ? 'bg-primary text-on-primary border-primary font-semibold'
                  : 'bg-surface-secondary border-border text-text-secondary hover:text-text-primary hover:border-primary/40',
              ].join(' ')}
            >
              <CategoryIcon category={category.id} className="w-3.5 h-3.5 shrink-0" />
              <span>{category.name}</span>
            </button>
          )
        })}
      </div>

      {activeCategoryMeta ? (
        <p className="text-caption text-text-secondary">
          <strong className="text-text-primary font-medium">
            {activeCategoryMeta.name}:
          </strong>{' '}
          {activeCategoryMeta.description}
        </p>
      ) : null}
    </Card>
  )
}
