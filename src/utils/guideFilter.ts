import type { ArticleCategoryId, GuideArticle } from '../types/runningGuide'

export type ArticleFilterCategory = 'all' | ArticleCategoryId

export function filterArticles(
  articles: readonly GuideArticle[],
  category: ArticleFilterCategory,
  searchQuery: string,
): GuideArticle[] {
  const normalizedQuery = searchQuery.trim().toLowerCase()

  return articles.filter((article) => {
    const matchesCategory = category === 'all' || article.category === category
    if (!matchesCategory) {
      return false
    }

    if (normalizedQuery === '') {
      return true
    }

    const inTitle = article.title.toLowerCase().includes(normalizedQuery)
    const inDescription = article.shortDescription
      .toLowerCase()
      .includes(normalizedQuery)
    return inTitle || inDescription
  })
}

export function getRelatedArticles(
  articles: readonly GuideArticle[],
  currentArticle: GuideArticle,
  limit = 3,
): GuideArticle[] {
  const sameCategory = articles.filter(
    (item) =>
      item.id !== currentArticle.id &&
      item.category === currentArticle.category,
  )

  const otherCategories = articles.filter(
    (item) =>
      item.id !== currentArticle.id &&
      item.category !== currentArticle.category,
  )

  return [...sameCategory, ...otherCategories].slice(0, limit)
}
