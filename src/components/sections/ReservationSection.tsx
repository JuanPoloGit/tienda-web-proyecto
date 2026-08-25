import { siteConfig } from '../../config/site.config'
import { ReservationForm } from '../reservation/ReservationForm'
import { Container } from '../ui/Container'

interface ReservationSectionProps {
  selectedProductId: string
  onProductChange: (productId: string) => void
}

export const ReservationSection = ({
  selectedProductId,
  onProductChange,
}: ReservationSectionProps) => (
  <section id="reservar" className="scroll-mt-20 bg-white py-16 sm:py-24">
    <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-start">
      <div className="lg:sticky lg:top-24">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">Reserva</p>
        <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
          Aparta la tuya antes de que llegue la tanda
        </h2>
        <p className="mt-4 text-base leading-relaxed text-ink-500">
          Cada reserva nos dice cuánto pedir. Entre más gente reserve, más unidades traemos y más
          rápido despachamos.
        </p>

        <ul className="mt-7 space-y-3">
          {[
            'No se paga nada al reservar.',
            'Se despacha en orden de llegada.',
            `Pagos por Nequi (${siteConfig.payment.nequiNumber}) o contra entrega.`,
          ].map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm text-ink-600">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-100 text-[11px] font-bold text-brand-700">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <ReservationForm selectedProductId={selectedProductId} onProductChange={onProductChange} />
    </Container>
  </section>
)
