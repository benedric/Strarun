import { ArrowRight, Clock } from 'lucide-react'
import { getCategoryById } from '../../constants/runningGuideArticles'
import type { GuideArticle } from '../../types/runningGuide'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { CategoryIcon } from './CategoryIcon'

export interface ArticleCardProps {
  article: GuideArticle
  featured?: boolean
  onOpen: (article: GuideArticle) => void
}

export function ArticleCard({
  article,
  featured = false,
  onOpen,
}: ArticleCardProps) {
  const category = getCategoryById(article.category)

  if (featured) {
    return (
      <Card
        variant="highlighted"
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div className="flex flex-col gap-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant="primary">Featured Guide</Badge>
            <Badge variant={category.badgeVariant}>{category.name}</Badge>
            <span className="inline-flex items-center gap-1 text-caption text-text-secondary tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readingTimeMinutes} min read
            </span>
          </div>

          <h3 className="text-headline-md text-text-primary tracking-tight">
            {article.title}
          </h3>
          <p className="text-body-lg text-text-secondary text-pretty">
            {article.shortDescription}
          </p>
        </div>

        <div className="shrink-0">
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => onOpen(article)}
          >
            Read featured guide
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card
      variant="interactive"
      className="h-full flex flex-col justify-between gap-5"
    >
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={category.badgeVariant} className="gap-1.5">
            <CategoryIcon category={article.category} className="w-3.5 h-3.5" />
            <span>{category.name}</span>
          </Badge>
          <span className="inline-flex items-center gap-1 text-caption text-text-secondary tabular-nums">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h3 className="text-title-lg text-text-primary">{article.title}</h3>
        <p className="text-body-md text-text-secondary text-pretty">
          {article.shortDescription}
        </p>
      </div>

      <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
        <span className="text-caption text-text-secondary tabular-nums">
          {article.keyTakeaways.length} key takeaways
        </span>
        <button
          type="button"
          onClick={() => onOpen(article)}
          className="inline-flex items-center gap-1.5 text-label-lg text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          <span>Read article</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </Card>
  )
}
