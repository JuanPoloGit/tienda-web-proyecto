import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface FieldProps {
  label: string
  htmlFor: string
  error?: string
  hint?: string
  children: ReactNode
  className?: string
}

export const Field = ({ label, htmlFor, error, hint, children, className }: FieldProps) => (
  <div className={cn('flex flex-col gap-1.5', className)}>
    <label htmlFor={htmlFor} className="text-sm font-semibold text-ink-700">
      {label}
    </label>
    {children}
    {error ? (
      <p className="text-xs font-medium text-brand-600">{error}</p>
    ) : hint ? (
      <p className="text-xs text-ink-400">{hint}</p>
    ) : null}
  </div>
)
