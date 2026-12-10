export interface BrandLogoProps {
  compact?: boolean
  href?: string
  onSelect?: () => void
}

export function BrandLogo({
  compact = false,
  href = '/',
  onSelect,
}: BrandLogoProps) {
  return (
    <a
      href={href}
      onClick={(event) => {
        if (onSelect) {
          event.preventDefault()
          onSelect()
        }
      }}
      className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      aria-label="STRARUN Home"
    >
      <span className="w-8 h-8 rounded-md bg-primary flex items-center justify-center shrink-0">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 17L10.5 7H14.5L11.5 12.5H17.5L12 19H8.5L11.5 14H6.5L5 17Z"
            fill="#101310"
          />
        </svg>
      </span>
      {!compact ? (
        <span className="flex flex-col">
          <span className="text-title-md tracking-tight text-text-primary leading-none">
            STRARUN
          </span>
          <span className="text-caption text-text-secondary mt-0.5">
            Strategy of Running
          </span>
        </span>
      ) : null}
    </a>
  )
}
