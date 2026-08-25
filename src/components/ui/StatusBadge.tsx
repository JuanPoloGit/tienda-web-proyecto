import type { ProductStatus } from '../../types'
import { cn } from '../../lib/cn'

const styles: Record<ProductStatus, { label: string; className: string; dot: string }> = {
  disponible: {
    label: 'Disponible',
    className: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    dot: 'bg-emerald-500',
  },
  agotado: {
    label: 'Agotado · reserva abierta',
    className: 'bg-brand-50 text-brand-700 ring-brand-200',
    dot: 'bg-brand-500',
  },
  preventa: {
    label: 'Preventa',
    className: 'bg-amber-50 text-amber-700 ring-amber-200',
    dot: 'bg-amber-500',
  },
}

interface StatusBadgeProps {
  status: ProductStatus
  className?: string
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const style = styles[status]
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset',
        style.className,
        className,
      )}
    >
      <span className={cn('size-1.5 rounded-full', style.dot)} />
      {style.label}
    </span>
  )
}
