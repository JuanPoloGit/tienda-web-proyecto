/**
 * Contratos de dominio.
 * Todo lo que la UI consume pasa por estos tipos: cuando llegue el backend
 * real (o el scraper de tendencias), solo cambia el origen de los datos,
 * no los componentes.
 */

export type ProductStatus =
  /** Hay unidades en Barranquilla, se despacha ya. */
  | 'disponible'
  /** Sin stock, pero se acepta reserva para la próxima tanda. */
  | 'agotado'
  /** Aún no llega la primera tanda: solo preventa. */
  | 'preventa'

export interface Product {
  /** Slug estable. No cambiarlo después de publicar: se usa en enlaces. */
  readonly id: string
  readonly name: string
  /** Una línea, la que se ve en la tarjeta del catálogo. */
  readonly tagline: string
  /** Párrafo del detalle. */
  readonly description: string
  /** Precio unitario en COP (entero, sin separadores). */
  readonly price: number
  /** Precio tachado, para mostrar descuento. `null` = sin comparación. */
  readonly compareAtPrice: number | null
  readonly status: ProductStatus
  /** Ruta o URL de la foto. Vacío => se dibuja un placeholder gráfico. */
  readonly image: string
  /** Bullets cortos del detalle (material, tamaño, contenido...). */
  readonly highlights: readonly string[]
  /** Fecha estimada de entrega, texto libre: "Primera semana de septiembre". */
  readonly eta: string
  /** Se destaca en el catálogo con un borde y una etiqueta. */
  readonly featured: boolean
}

export interface ReservationInput {
  readonly productId: string
  readonly quantity: number
  readonly fullName: string
  /** Solo dígitos, 10 caracteres (Colombia). */
  readonly whatsapp: string
  readonly city: string
  readonly notes: string
}

export interface ReservationReceipt {
  readonly code: string
  readonly createdAt: string
  readonly input: ReservationInput
}

export type ReservationErrors = Partial<Record<keyof ReservationInput, string>>

export type SubmitState = 'idle' | 'submitting' | 'success' | 'error'
