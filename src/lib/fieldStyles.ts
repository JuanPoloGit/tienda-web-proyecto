import { cn } from './cn'

/** Clases compartidas por input, select y textarea del formulario. */
export const fieldClasses = (hasError: boolean): string =>
  cn(
    'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink-900 transition placeholder:text-ink-400',
    'focus:outline-none focus:ring-2 focus:ring-brand-500/30',
    hasError ? 'border-brand-400 focus:border-brand-500' : 'border-ink-200 focus:border-brand-400',
  )
