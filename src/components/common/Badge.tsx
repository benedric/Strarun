import type { HTMLAttributes, ReactNode } from 'react'

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  children: ReactNode
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-secondary border border-border text-text-secondary',
  primary: 'bg-primary-container text-on-primary-container border border-transparent',
  success: 'bg-success-container text-on-success-container border border-transparent',
  warning: 'bg-warning-container text-on-warning-container border border-transparent',
  danger: 'bg-danger-container text-on-danger-container border border-transparent',
}

export function Badge({
  variant = 'neutral',
  className = '',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-label-md whitespace-nowrap',
        VARIANT_CLASSES[variant],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </span>
  )
}
