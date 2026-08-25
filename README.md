# Tienda — maqueta v0

Landing de catálogo + reserva/preventa. Es la **primera versión**: sirve para
mostrarla, medir interés y decidir cuánto pedir. Todavía **no hay backend**:
las reservas se validan y se muestran en pantalla, pero no se guardan.

Stack: **Vite + React 19 + TypeScript + Tailwind v4**. Sin dependencias extra.

---

## Correr en local

```bash
npm install
npm run dev        # http://localhost:5173
```

Otros comandos:

```bash
npm run build      # typecheck + build de producción en dist/
npm run preview    # sirve dist/ para revisar el build
npm run lint
```

---

## Qué tocar para personalizar

Todo el contenido está separado del código de la UI. En la práctica solo se
tocan dos archivos:

| Archivo | Qué controla |
|---|---|
| `src/config/site.config.ts` | Nombre de la tienda, textos del hero, WhatsApp, Instagram, TikTok, Nequi, pasos y preguntas frecuentes |
| `src/data/products.ts` | Catálogo: nombre, precio, estado (`disponible` / `agotado` / `preventa`), fotos y detalles |

Buscar la palabra `PLACEHOLDER` en el proyecto: todo lo que aparezca ahí es
relleno y hay que reemplazarlo.

**Colores de marca:** `src/index.css`, bloque `@theme`. Cambiando la escala
`--color-brand-*` cambia toda la página; no hay colores sueltos en los
componentes.

**Fotos:** dejarlas en `public/productos/` y referenciarlas como
`image: './productos/archivo.jpg'`. Si `image` queda vacío se dibuja un
placeholder gráfico, así que la página nunca se rompe por falta de fotos.

---

## Estructura

```
src/
├── config/site.config.ts    # marca, textos y contactos
├── data/products.ts         # catálogo
├── types/index.ts           # contratos de dominio
├── lib/
│   ├── format.ts            # precios COP, links de WhatsApp
│   ├── cn.ts                # clases condicionales
│   └── reservations.ts      # ← punto de cambio para conectar backend
├── hooks/useReservationForm.ts
└── components/
    ├── ui/                  # Button, Container, Section, StatusBadge
    ├── layout/              # Header, Footer
    ├── sections/            # Hero, TrustBar, Catalog, HowItWorks, Faq, Reserva
    ├── product/             # Card, Modal, Image
    └── reservation/         # Form, Field, Success
```

---

## Siguiente paso (v1): guardar las reservas

Hoy `src/lib/reservations.ts` usa un `MockReservationGateway` que solo imprime
la reserva en consola. La interfaz `ReservationGateway` es el único punto que
hay que implementar para conectar algo real — ningún componente cambia:

1. **Rápido:** Formspree o Google Apps Script → la reserva llega al correo o a
   una hoja de cálculo.
2. **Bien:** endpoint propio (FastAPI / Supabase) → ahí sí se puede analizar
   demanda: qué días entran más reservas, de dónde viene el tráfico, qué
   producto rota.

---

## Publicar la página

```bash
npm run build      # genera la carpeta dist/
```

`dist/` es HTML, CSS y JS estáticos: se puede servir desde cualquier hosting
(Netlify, Vercel, Cloudflare Pages, un hosting propio o el que prefieran).

`vite.config.ts` usa `base: './'` (rutas relativas), así que funciona igual
servido desde la raíz de un dominio o desde una subcarpeta. Si más adelante se
agrega un router con rutas reales, ahí sí hay que ajustar `base`.
