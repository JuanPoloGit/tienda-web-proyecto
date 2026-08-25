import { useEffect, useRef } from 'react'
import type { Product } from '../../types'
import { discountPercent, formatCOP } from '../../lib/format'
import { Button } from '../ui/Button'
import { StatusBadge } from '../ui/StatusBadge'
import { ProductImage } from './ProductImage'

interface ProductModalProps {
  product: Product | null
  onClose: () => void
  onReserve: (product: Product) => void
}

export const ProductModal = ({ product, onClose, onReserve }: ProductModalProps) => {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!product) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [product, onClose])

  if (!product) return null

  const discount = discountPercent(product.price, product.compareAtPrice)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-900/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="grid gap-0 sm:grid-cols-2">
          <div className="relative aspect-[4/3] bg-ink-100 sm:aspect-auto sm:min-h-[22rem]">
            <ProductImage src={product.image} alt={product.name} />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/90 text-ink-700 shadow-md transition hover:bg-white sm:hidden"
            >
              ✕
            </button>
          </div>

          <div className="relative p-6 sm:p-8">
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar"
              className="absolute right-4 top-4 hidden size-9 place-items-center rounded-full text-ink-400 transition hover:bg-ink-100 hover:text-ink-700 sm:grid"
            >
              ✕
            </button>

            <StatusBadge status={product.status} />

            <h3
              id="product-modal-title"
              className="mt-3 text-2xl font-extrabold tracking-tight text-ink-900"
            >
              {product.name}
            </h3>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold tracking-tight text-ink-900">
                {formatCOP(product.price)}
              </span>
              {product.compareAtPrice !== null && (
                <span className="text-base font-medium text-ink-400 line-through">
                  {formatCOP(product.compareAtPrice)}
                </span>
              )}
              {discount !== null && (
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-bold text-brand-700">
                  -{discount}%
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-600">{product.description}</p>

            <ul className="mt-5 space-y-2">
              {product.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2 text-sm text-ink-600">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-500" />
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-2xl bg-ink-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-ink-400">Entrega</p>
              <p className="mt-1 text-sm font-semibold text-ink-800">{product.eta}</p>
            </div>

            <Button
              size="lg"
              className="mt-6 w-full"
              onClick={() => {
                onReserve(product)
                onClose()
              }}
            >
              {product.status === 'disponible' ? 'Pedir ahora' : 'Reservar la mía'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
