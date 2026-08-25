import { siteConfig } from '../../config/site.config'
import { Section } from '../ui/Section'

export const Faq = () => (
  <Section id="faq" eyebrow="Preguntas" title="Lo que más nos preguntan">
    <div className="grid gap-3 lg:grid-cols-2">
      {siteConfig.faq.map((item) => (
        <details
          key={item.q}
          className="group rounded-2xl border border-ink-200 bg-white px-5 py-4 transition hover:border-ink-300"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-ink-900 marker:hidden">
            {item.q}
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink-100 text-ink-500 transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-ink-500">{item.a}</p>
        </details>
      ))}
    </div>
  </Section>
)
