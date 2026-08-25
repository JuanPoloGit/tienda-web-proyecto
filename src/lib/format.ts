const copFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
})

/** 45000 => "$ 45.000" */
export const formatCOP = (value: number): string => copFormatter.format(value)

/** Deja solo dígitos (para el WhatsApp digitado por el cliente). */
export const digitsOnly = (value: string): string => value.replace(/\D/g, '')

export const discountPercent = (price: number, compareAtPrice: number | null): number | null => {
  if (compareAtPrice === null || compareAtPrice <= price) return null
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
}

export const buildWhatsAppLink = (phone: string, message: string): string =>
  `https://wa.me/${digitsOnly(phone)}?text=${encodeURIComponent(message)}`
