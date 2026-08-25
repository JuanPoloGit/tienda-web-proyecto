import { cn } from '../../lib/cn'

interface ProductImageProps {
  src: string
  alt: string
  className?: string
}

/**
 * Si todavía no hay foto (`src` vacío), dibuja un marcador gráfico en vez de
 * romper el layout. Así se puede maquetar y mostrar la página sin fotos.
 */
export const ProductImage = ({ src, alt, className }: ProductImageProps) => {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={cn('size-full object-cover', className)}
      />
    )
  }

  return (
    <div
      role="img"
      aria-label={`${alt} (sin foto todavía)`}
      className={cn(
        'flex size-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-100 via-brand-50 to-ink-100',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-9 text-brand-400" aria-hidden="true">
        <path
          d="M3 16.5 8.25 11l4.5 4.5 2.25-2.25L21 19M4.5 4.5h15A1.5 1.5 0 0 1 21 6v12a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V6a1.5 1.5 0 0 1 1.5-1.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[11px] font-bold uppercase tracking-widest text-brand-500">
        Foto pendiente
      </span>
    </div>
  )
}
