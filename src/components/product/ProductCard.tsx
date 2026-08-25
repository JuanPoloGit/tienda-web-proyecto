import type { Product } from '../../types'
import { cn } from '../../lib/cn'
import { discountPercent, formatCOP } from '../../lib/format'
import { Button } from '../ui/Button'
import { StatusBadge } from '../ui/StatusBadge'
import { ProductImage } from './ProductImage'

interface ProductCardProps {
  product: Product
  onOpenDetail: (product: Product) => void
  onReserve: (product: Product) => void
}

export const ProductCard = ({ product, onOpenDetail, onReserve }: ProductCardProps) => {
  const discount = discountPercent(product.price, product.compareAtPrice)

  return (
    <article
      className={cn(
        'group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/5',
        product.featured ? 'border-brand-300 shadow-lg shadow-brand-600/10' : 'border-ink-200',
      )}
    >
      <button
        type="button"
        onClick={() => onOpenDetail(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ink-100 text-left"
        aria-label={`Ver detalle de ${product.name}`}
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          className="transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <StatusBadge status={product.status} />
          {product.featured && (
            <span className="rounded-full bg-ink-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
              Más pedido
            </span>
          )}
        </div>
        {discount !== null && (
          <span className="absolute bottom-3 right-3 rounded-full bg-brand-600 px-2.5 py-1 text-[11px] font-bold text-white shadow-md shadow-brand-900/20">
            -{discount}%
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-ink-900">{product.name}</h3>
        <p className="mt-1 text-sm text-ink-500">{product.tagline}</p>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-2xl font-extrabold tracking-tight text-ink-900">
            {formatCOP(product.price)}
          </span>
          {product.compareAtPrice !== null && (
            <span className="text-sm font-medium text-ink-400 line-through">
              {formatCOP(product.compareAtPrice)}
            </span>
          )}
        </div>

        <p className="mt-1 text-xs font-medium text-ink-400">{product.eta}</p>

        <div className="mt-5 flex gap-2 pt-1">
          <Button className="flex-1" onClick={() => onReserve(product)}>
            {product.status === 'disponible' ? 'Pedir ahora' : 'Reservar'}
          </Button>
          <Button variant="secondary" onClick={() => onOpenDetail(product)}>
            Detalle
          </Button>
        </div>
      </div>
    </article>
  )
}
