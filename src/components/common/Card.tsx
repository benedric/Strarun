import type { HTMLAttributes, ReactNode } from 'react'

export type CardVariant = 'default' | 'elevated' | 'highlighted' | 'interactive'
export type CardPadding = 'none' | 'sm' | 'md'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'section' | 'div'
  variant?: CardVariant
  padding?: CardPadding
  children: ReactNode
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'bg-surface border border-border',
  elevated: 'bg-surface-secondary border border-border',
  highlighted: 'bg-surface border border-primary/50',
  interactive:
    'bg-surface border border-border transition-colors duration-120 ease-state-change hover:bg-surface-secondary hover:border-primary/50',
}

const PADDING_CLASSES: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
}

export function Card({
  as = 'article',
  variant = 'default',
  padding = 'md',
  className = '',
  children,
  ...props
}: CardProps) {
  const Component = as

  return (
    <Component
      className={[
        'rounded-lg',
        VARIANT_CLASSES[variant],
        PADDING_CLASSES[padding],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </Component>
  )
}
