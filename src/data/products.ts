import type { Product } from '../types'

/**
 * Catálogo. Todo es PLACEHOLDER: nombres, precios y textos son de relleno.
 *
 * Regla de negocio acordada: 3 productos, máximo 5. Si esta lista crece
 * más de eso, revisar antes — el catálogo corto es parte de la estrategia.
 *
 * Para poner fotos: dejarlas en `public/productos/<archivo>.jpg` y
 * escribir aquí `image: './productos/<archivo>.jpg'`.
 * Si `image` queda vacío se dibuja un placeholder gráfico automáticamente.
 */
export const products: readonly Product[] = [
  {
    id: 'producto-1',
    name: 'PLACEHOLDER · Producto 1',
    tagline: 'El más pedido de la primera tanda',
    description:
      'PLACEHOLDER: dos o tres líneas describiendo el producto, para qué sirve y por qué la gente lo está buscando. Este texto es el que convierte, vale la pena escribirlo bien.',
    price: 45000,
    compareAtPrice: 60000,
    status: 'agotado',
    image: '',
    highlights: [
      'PLACEHOLDER: material o composición',
      'PLACEHOLDER: tamaño o presentación',
      'PLACEHOLDER: qué incluye',
    ],
    eta: 'Primera semana de septiembre',
    featured: true,
  },
  {
    id: 'producto-2',
    name: 'PLACEHOLDER · Producto 2',
    tagline: 'Segunda referencia del pedido',
    description:
      'PLACEHOLDER: descripción del segundo producto. Mantener el mismo tono que el primero.',
    price: 38000,
    compareAtPrice: null,
    status: 'preventa',
    image: '',
    highlights: ['PLACEHOLDER: detalle 1', 'PLACEHOLDER: detalle 2'],
    eta: 'Primera semana de septiembre',
    featured: false,
  },
  {
    id: 'producto-3',
    name: 'PLACEHOLDER · Producto 3',
    tagline: 'Disponible para entrega inmediata',
    description:
      'PLACEHOLDER: descripción del tercer producto. Este está marcado como disponible para mostrar cómo se ve una referencia con stock.',
    price: 52000,
    compareAtPrice: 65000,
    status: 'disponible',
    image: '',
    highlights: ['PLACEHOLDER: detalle 1', 'PLACEHOLDER: detalle 2', 'PLACEHOLDER: detalle 3'],
    eta: 'Entrega en 24–48 h en Barranquilla',
    featured: false,
  },
]

export const getProductById = (id: string): Product | undefined =>
  products.find((product) => product.id === id)
