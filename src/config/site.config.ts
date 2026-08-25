/**
 * ÚNICO archivo que hay que tocar para cambiar marca, textos y contactos.
 * Todo lo que dice PLACEHOLDER es relleno: reemplazar con lo real.
 */

export const siteConfig = {
  /** PLACEHOLDER */
  brandName: 'NOMBRE_TIENDA',
  /** PLACEHOLDER — se muestra debajo del logo en el footer */
  tagline: 'Productos de tendencia, traídos a Barranquilla.',

  hero: {
    /** PLACEHOLDER */
    eyebrow: 'Primera tanda · septiembre',
    /** PLACEHOLDER */
    title: 'El producto que todo el mundo está buscando',
    /** PLACEHOLDER */
    subtitle:
      'Se agotó la primera tanda en días. Reserva la tuya ahora y te escribimos por WhatsApp apenas llegue el nuevo pedido.',
    primaryCta: 'Reservar la mía',
    secondaryCta: 'Ver catálogo',
  },

  /** Barra de confianza bajo el hero. PLACEHOLDER: ajustar a lo real. */
  trustPoints: [
    { label: 'Envíos', value: 'Toda Colombia' },
    { label: 'Entrega en Barranquilla', value: '24–48 h' },
    { label: 'Pago', value: 'Nequi · contra entrega' },
    { label: 'Reservas activas', value: '+120' },
  ],

  contact: {
    /** PLACEHOLDER — número de WhatsApp con indicativo, solo dígitos */
    whatsapp: '573000000000',
    /** PLACEHOLDER */
    instagram: 'https://instagram.com/USUARIO',
    /** PLACEHOLDER */
    tiktok: 'https://tiktok.com/@USUARIO',
    /** PLACEHOLDER */
    email: 'correo@ejemplo.com',
    city: 'Barranquilla, Atlántico',
  },

  payment: {
    /** PLACEHOLDER — se muestra en el paso de confirmación */
    nequiNumber: '300 000 0000',
    nequiHolder: 'NOMBRE DEL TITULAR',
  },

  howItWorks: [
    {
      title: 'Reservas sin pagar',
      body: 'Dejas tus datos y la cantidad. No se cobra nada en este paso.',
    },
    {
      title: 'Te confirmamos por WhatsApp',
      body: 'Apenas llega la tanda te escribimos con el total y el tiempo de entrega.',
    },
    {
      title: 'Pagas y despachamos',
      body: 'Nequi o contra entrega en Barranquilla. Envíos a todo el país por transportadora.',
    },
  ],

  faq: [
    {
      q: '¿Reservar me obliga a comprar?',
      a: 'No. La reserva solo aparta tu unidad en la próxima tanda; puedes cancelar cuando te escribamos.',
    },
    {
      q: '¿Cuándo llega el próximo pedido?',
      a: 'PLACEHOLDER: primera semana de septiembre. Las reservas se despachan en orden de llegada.',
    },
    {
      q: '¿Hacen envíos fuera de Barranquilla?',
      a: 'Sí, a todo Colombia. El costo del envío se confirma por WhatsApp según la ciudad.',
    },
    {
      q: '¿Cómo se paga?',
      a: 'PLACEHOLDER: Nequi o contra entrega en Barranquilla. Estamos habilitando pago con tarjeta.',
    },
  ],
} as const

export type SiteConfig = typeof siteConfig
