import { products } from '../../data/products'
import type { Product } from '../../types'
import { ProductCard } from '../product/ProductCard'
import { Section } from '../ui/Section'

interface CatalogProps {
  onOpenDetail: (product: Product) => void
  onReserve: (product: Product) => void
}

export const Catalog = ({ onOpenDetail, onReserve }: CatalogProps) => (
  <Section
    id="catalogo"
    eyebrow="Catálogo"
    title="Pocas referencias, las que sí rotan"
    description="Trabajamos con 3 productos a la vez. Si algo aparece como agotado, la reserva sigue abierta para la próxima tanda."
  >
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onOpenDetail={onOpenDetail}
          onReserve={onReserve}
        />
      ))}
    </div>
  </Section>
)
