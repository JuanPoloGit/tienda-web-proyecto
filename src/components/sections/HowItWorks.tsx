import { siteConfig } from '../../config/site.config'
import { Section } from '../ui/Section'

export const HowItWorks = () => (
  <Section
    id="como-funciona"
    eyebrow="Cómo funciona"
    title="Tres pasos, sin enredos"
    className="bg-ink-50"
    centered
  >
    <ol className="grid gap-5 sm:grid-cols-3">
      {siteConfig.howItWorks.map((step, index) => (
        <li
          key={step.title}
          className="relative rounded-3xl border border-ink-200 bg-white p-6 shadow-sm"
        >
          <span className="grid size-10 place-items-center rounded-2xl bg-brand-600 text-base font-extrabold text-white">
            {index + 1}
          </span>
          <h3 className="mt-4 text-base font-bold text-ink-900">{step.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.body}</p>
        </li>
      ))}
    </ol>
  </Section>
)
