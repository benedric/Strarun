import { AlertTriangle, ArrowLeft, CheckCircle2, Clock } from 'lucide-react'
import { getCategoryById } from '../../constants/runningGuideArticles'
import type { GuideArticle } from '../../types/runningGuide'
import { Badge } from '../common/Badge'
import { Button } from '../common/Button'
import { Card } from '../common/Card'
import { ArticleCard } from './ArticleCard'
import { CategoryIcon } from './CategoryIcon'

export interface ArticleDetailViewProps {
  article: GuideArticle
  relatedArticles: readonly GuideArticle[]
  onBack: () => void
  onSelectArticle: (article: GuideArticle) => void
}

export function ArticleDetailView({
  article,
  relatedArticles,
  onBack,
  onSelectArticle,
}: ArticleDetailViewProps) {
  const category = getCategoryById(article.category)

  return (
    <div className="flex flex-col gap-8">
      <div>
        <Button
          variant="secondary"
          size="sm"
          leftIcon={<ArrowLeft className="w-4 h-4" />}
          onClick={onBack}
        >
          Back to Running Guide
        </Button>
      </div>

      <article className="max-w-3xl flex flex-col gap-6">
        <header className="flex flex-col gap-3 pb-6 border-b border-border">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge variant={category.badgeVariant} className="gap-1.5">
              <CategoryIcon category={article.category} className="w-3.5 h-3.5" />
              <span>{category.name}</span>
            </Badge>
            <span className="inline-flex items-center gap-1 text-caption text-text-secondary tabular-nums">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {article.readingTimeMinutes} min read
            </span>
          </div>

          <h2 className="text-headline-lg-mobile md:text-headline-lg text-text-primary tracking-tight">
            {article.title}
          </h2>
          <p className="text-body-lg text-text-secondary">
            {article.shortDescription}
          </p>
        </header>

        {/* Full Article Body */}
        <div className="flex flex-col gap-6">
          {article.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h3 className="text-title-lg text-text-primary">
                {section.heading}
              </h3>
              {section.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-body-lg text-text-primary/90 leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Safety / Educational Notice when present */}
        {article.safetyNote ? (
          <Card
            as="div"
            variant="elevated"
            padding="sm"
            role="note"
            className="flex items-start gap-3 border-warning/40"
          >
            <AlertTriangle
              className="w-5 h-5 text-warning shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1">
              <span className="text-label-lg text-text-primary">
                Educational Guidance Note
              </span>
              <p className="text-body-md text-text-secondary">
                {article.safetyNote}
              </p>
            </div>
          </Card>
        ) : null}

        {/* Key Takeaways */}
        <Card as="section" aria-labelledby="takeaways-heading" className="flex flex-col gap-3">
          <h3 id="takeaways-heading" className="text-title-lg text-text-primary">
            Key Takeaways
          </h3>
          <ul className="flex flex-col gap-2.5">
            {article.keyTakeaways.map((takeaway) => (
              <li key={takeaway} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 text-primary shrink-0 mt-1"
                  aria-hidden="true"
                />
                <span className="text-body-md text-text-primary">
                  {takeaway}
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 ? (
        <section
          aria-labelledby="related-articles-heading"
          className="pt-6 border-t border-border flex flex-col gap-4"
        >
          <h3
            id="related-articles-heading"
            className="text-title-lg text-text-primary"
          >
            Related Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {relatedArticles.map((related) => (
              <ArticleCard
                key={related.id}
                article={related}
                onOpen={onSelectArticle}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
