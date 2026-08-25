import { siteConfig } from '../../config/site.config'
import { getProductById } from '../../data/products'
import { buildWhatsAppLink } from '../../lib/format'
import type { ReservationReceipt } from '../../types'
import { Button } from '../ui/Button'

interface ReservationSuccessProps {
  receipt: ReservationReceipt
  onReset: () => void
}

export const ReservationSuccess = ({ receipt, onReset }: ReservationSuccessProps) => {
  const product = getProductById(receipt.input.productId)
  const message = `Hola, acabo de reservar por la página. Código ${receipt.code}. Producto: ${
    product?.name ?? receipt.input.productId
  } x${receipt.input.quantity}.`

  return (
    <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
          ✓
        </span>
        <div>
          <h3 className="text-lg font-bold text-ink-900">Reserva registrada</h3>
          <p className="text-sm text-ink-600">Te escribimos por WhatsApp apenas llegue la tanda.</p>
        </div>
      </div>

      <dl className="mt-6 grid gap-3 rounded-2xl bg-white p-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-ink-400">Código</dt>
          <dd className="mt-0.5 font-mono text-base font-bold text-ink-900">{receipt.code}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-ink-400">Producto</dt>
          <dd className="mt-0.5 font-semibold text-ink-800">
            {product?.name ?? receipt.input.productId} × {receipt.input.quantity}
          </dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-ink-400">A nombre de</dt>
          <dd className="mt-0.5 font-semibold text-ink-800">{receipt.input.fullName}</dd>
        </div>
        <div>
          <dt className="text-xs font-bold uppercase tracking-wide text-ink-400">Ciudad</dt>
          <dd className="mt-0.5 font-semibold text-ink-800">{receipt.input.city}</dd>
        </div>
      </dl>

      <p className="mt-4 text-xs leading-relaxed text-ink-500">
        Maqueta: la reserva todavía no se guarda en ningún servidor, solo queda en la consola del
        navegador. Ese es el siguiente paso del proyecto.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <a href={buildWhatsAppLink(siteConfig.contact.whatsapp, message)} target="_blank" rel="noreferrer">
          <Button>Confirmar por WhatsApp</Button>
        </a>
        <Button variant="secondary" onClick={onReset}>
          Hacer otra reserva
        </Button>
      </div>
    </div>
  )
}
