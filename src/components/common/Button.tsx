import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-on-primary border border-transparent hover:bg-primary/90 active:bg-primary/80',
  secondary:
    'bg-surface-secondary text-text-primary border border-border hover:border-primary/50 hover:bg-surface-secondary/80 active:bg-surface',
  ghost:
    'bg-transparent text-text-secondary border border-transparent hover:text-text-primary hover:bg-surface-secondary active:bg-surface',
  danger:
    'bg-danger-container text-on-danger-container border border-danger/30 hover:bg-danger/20 active:bg-danger/30',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3 py-1.5 text-label-md gap-1.5',
  md: 'min-h-11 px-4 py-2 text-label-lg gap-2',
  lg: 'min-h-12 px-6 py-3 text-label-lg gap-2',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center rounded-md font-semibold transition-colors duration-120 ease-state-change',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:opacity-50',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {leftIcon ? <span aria-hidden="true" className="shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span aria-hidden="true" className="shrink-0">{rightIcon}</span> : null}
    </button>
  )
}
