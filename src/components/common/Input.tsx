import { useId, type InputHTMLAttributes } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
  tabular?: boolean
}

export function Input({
  label,
  hint,
  error,
  tabular = false,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const messageId = `${inputId}-message`
  const hasMessage = Boolean(error || hint)

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-caption text-text-secondary">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={hasMessage ? messageId : undefined}
        className={[
          'w-full min-h-11 px-4 py-2 rounded-md bg-surface-secondary border text-body-md text-text-primary',
          'placeholder:text-text-secondary/70 transition-colors duration-120 ease-state-change',
          'focus:outline-none focus:ring-2',
          'disabled:opacity-50',
          error
            ? 'border-danger focus:border-danger focus:ring-danger/40'
            : 'border-border focus:border-primary focus:ring-primary/40',
          tabular ? 'tabular-nums' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {error ? (
        <p id={messageId} role="alert" className="text-caption text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={messageId} className="text-caption text-text-secondary">
          {hint}
        </p>
      ) : null}
    </div>
  )
}
