import { products } from '../../data/products'
import { formatCOP } from '../../lib/format'
import { useReservationForm } from '../../hooks/useReservationForm'
import { Button } from '../ui/Button'
import { fieldClasses } from '../../lib/fieldStyles'
import { Field } from './Field'
import { ReservationSuccess } from './ReservationSuccess'

interface ReservationFormProps {
  /** Producto preseleccionado al llegar desde el catálogo. */
  selectedProductId: string
  onProductChange: (productId: string) => void
}

export const ReservationForm = ({ selectedProductId, onProductChange }: ReservationFormProps) => {
  const { values, errors, state, receipt, setField, submit, reset } = useReservationForm({
    productId: selectedProductId,
  })

  if (state === 'success' && receipt) {
    return <ReservationSuccess receipt={receipt} onReset={reset} />
  }

  const total = products.find((product) => product.id === selectedProductId)

  return (
    <form
      className="rounded-3xl border border-ink-200 bg-white p-6 shadow-xl shadow-ink-900/5 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault()
        void submit()
      }}
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Producto" htmlFor="productId" error={errors.productId} className="sm:col-span-2">
          <select
            id="productId"
            value={selectedProductId}
            onChange={(event) => onProductChange(event.target.value)}
            className={fieldClasses(Boolean(errors.productId))}
          >
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name} — {formatCOP(product.price)}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Nombre completo" htmlFor="fullName" error={errors.fullName}>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="Ej. Diego Giraldo"
            value={values.fullName}
            onChange={(event) => setField('fullName', event.target.value)}
            className={fieldClasses(Boolean(errors.fullName))}
          />
        </Field>

        <Field
          label="WhatsApp"
          htmlFor="whatsapp"
          error={errors.whatsapp}
          hint="10 dígitos, sin indicativo."
        >
          <input
            id="whatsapp"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="3001234567"
            value={values.whatsapp}
            onChange={(event) => setField('whatsapp', event.target.value)}
            className={fieldClasses(Boolean(errors.whatsapp))}
          />
        </Field>

        <Field label="Ciudad" htmlFor="city" error={errors.city}>
          <input
            id="city"
            type="text"
            autoComplete="address-level2"
            placeholder="Barranquilla"
            value={values.city}
            onChange={(event) => setField('city', event.target.value)}
            className={fieldClasses(Boolean(errors.city))}
          />
        </Field>

        <Field label="Cantidad" htmlFor="quantity" error={errors.quantity}>
          <input
            id="quantity"
            type="number"
            min={1}
            max={24}
            value={values.quantity}
            onChange={(event) => setField('quantity', Number(event.target.value))}
            className={fieldClasses(Boolean(errors.quantity))}
          />
        </Field>

        <Field
          label="Notas (opcional)"
          htmlFor="notes"
          hint="Color, presentación, punto de entrega…"
          className="sm:col-span-2"
        >
          <textarea
            id="notes"
            rows={3}
            value={values.notes}
            onChange={(event) => setField('notes', event.target.value)}
            className={fieldClasses(false)}
          />
        </Field>
      </div>

      {total && (
        <div className="mt-5 flex items-center justify-between rounded-2xl bg-ink-50 px-4 py-3">
          <span className="text-sm font-medium text-ink-500">Estimado</span>
          <span className="text-lg font-extrabold text-ink-900">
            {formatCOP(total.price * Math.max(values.quantity || 0, 0))}
          </span>
        </div>
      )}

      {state === 'error' && (
        <p className="mt-4 rounded-xl bg-brand-50 px-4 py-3 text-sm font-medium text-brand-700">
          No se pudo registrar la reserva. Intenta de nuevo.
        </p>
      )}

      <Button type="submit" size="lg" className="mt-5 w-full" disabled={state === 'submitting'}>
        {state === 'submitting' ? 'Enviando…' : 'Confirmar reserva'}
      </Button>

      <p className="mt-3 text-center text-xs text-ink-400">
        Reservar no cobra nada. Te confirmamos por WhatsApp antes de despachar.
      </p>
    </form>
  )
}
