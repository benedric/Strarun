import { useMemo, useState } from 'react'
import { BookOpen, ClipboardCheck, SearchX } from 'lucide-react'
import { Button } from '../components/common/Button'
import { Card } from '../components/common/Card'
import { PageHeader } from '../components/common/PageHeader'
import { ArticleCard } from '../components/running-guide/ArticleCard'
import { ArticleDetailView } from '../components/running-guide/ArticleDetailView'
import { ArticleSearchAndFilter } from '../components/running-guide/ArticleSearchAndFilter'
import { RaceDayChecklist } from '../components/running-guide/RaceDayChecklist'
import { GUIDE_ARTICLES } from '../constants/runningGuideArticles'
import type { GuideArticle } from '../types/runningGuide'
import {
  filterArticles,
  getRelatedArticles,
  type ArticleFilterCategory,
} from '../utils/guideFilter'

type GuideTab = 'articles' | 'checklist'

export function RunningGuide() {
  const [activeTab, setActiveTab] = useState<GuideTab>('articles')
  const [selectedCategory, setSelectedCategory] =
    useState<ArticleFilterCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null)

  const activeArticle = useMemo(
    () => GUIDE_ARTICLES.find((item) => item.id === activeArticleId) ?? null,
    [activeArticleId],
  )

  const filteredArticles = useMemo(
    () => filterArticles(GUIDE_ARTICLES, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  )

  const showFeaturedBanner =
    selectedCategory === 'all' && searchQuery.trim() === ''

  const featuredArticle = useMemo(
    () =>
      showFeaturedBanner
        ? (GUIDE_ARTICLES.find((item) => item.featured) ?? null)
        : null,
    [showFeaturedBanner],
  )

  const gridArticles = useMemo(() => {
    if (!featuredArticle) {
      return filteredArticles
    }
    return filteredArticles.filter((item) => item.id !== featuredArticle.id)
  }, [filteredArticles, featuredArticle])

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return []
    return getRelatedArticles(GUIDE_ARTICLES, activeArticle, 3)
  }, [activeArticle])

  const handleOpenArticle = (article: GuideArticle) => {
    setActiveArticleId(article.id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleClearFilters = () => {
    setSelectedCategory('all')
    setSearchQuery('')
  }

  const handleSelectTab = (tab: GuideTab) => {
    setActiveTab(tab)
    setActiveArticleId(null)
  }

  if (activeArticle) {
    return (
      <ArticleDetailView
        article={activeArticle}
        relatedArticles={relatedArticles}
        onBack={() => setActiveArticleId(null)}
        onSelectArticle={handleOpenArticle}
      />
    )
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <PageHeader
        title="Running Guide"
        description="Practical pacing strategies, training principles, fueling habits, and a persistent race-day preparation checklist."
        actions={
          <div
            role="tablist"
            aria-label="Running Guide sections"
            className="inline-flex items-center gap-1 p-1 rounded-md bg-surface border border-border"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'articles'}
              onClick={() => handleSelectTab('articles')}
              className={[
                'inline-flex items-center gap-2 min-h-10 px-3.5 py-1.5 rounded-sm text-label-md sm:text-label-lg transition-colors duration-120 ease-state-change',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                activeTab === 'articles'
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-text-secondary hover:text-text-primary',
              ].join(' ')}
            >
              <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Articles</span>
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={activeTab === 'checklist'}
              onClick={() => handleSelectTab('checklist')}
              className={[
                'inline-flex items-center gap-2 min-h-10 px-3.5 py-1.5 rounded-sm text-label-md sm:text-label-lg transition-colors duration-120 ease-state-change',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary',
                activeTab === 'checklist'
                  ? 'bg-primary text-on-primary font-semibold'
                  : 'text-text-secondary hover:text-text-primary',
              ].join(' ')}
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Race Day Checklist</span>
            </button>
          </div>
        }
      />

      {activeTab === 'checklist' ? (
        <RaceDayChecklist />
      ) : (
        <div className="flex flex-col gap-6">
          <ArticleSearchAndFilter
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            totalCount={GUIDE_ARTICLES.length}
            filteredCount={filteredArticles.length}
            onSearchChange={setSearchQuery}
            onSelectCategory={setSelectedCategory}
            onClearAll={handleClearFilters}
          />

          {featuredArticle ? (
            <ArticleCard
              article={featuredArticle}
              featured
              onOpen={handleOpenArticle}
            />
          ) : null}

          {filteredArticles.length === 0 ? (
            <Card className="flex flex-col items-center text-center gap-4 py-10">
              <span className="w-11 h-11 rounded-md bg-surface-secondary border border-border text-text-secondary flex items-center justify-center">
                <SearchX className="w-5 h-5" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1 max-w-md">
                <h3 className="text-title-md text-text-primary">
                  No matching articles found
                </h3>
                <p className="text-body-md text-text-secondary">
                  Try a different keyword or reset the active category filter to
                  browse all running guides.
                </p>
              </div>
              <Button
                variant="secondary"
                size="md"
                onClick={handleClearFilters}
              >
                Clear search and filter
              </Button>
            </Card>
          ) : (
            <section
              aria-label="Running guide articles"
              className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch"
            >
              {gridArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  onOpen={handleOpenArticle}
                />
              ))}
            </section>
          )}
        </div>
      )}
    </div>
  )
}
