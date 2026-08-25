import { siteConfig } from '../../config/site.config'
import { Button } from '../ui/Button'
import { Container } from '../ui/Container'

export const Hero = () => (
  <section id="inicio" className="relative overflow-hidden bg-white">
    {/* Fondo decorativo */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_36rem_at_75%_-10%,var(--color-brand-100),transparent_65%)]"
    />

    <Container className="grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:items-center">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-700">
          <span className="size-1.5 animate-pulse rounded-full bg-brand-500" />
          {siteConfig.hero.eyebrow}
        </span>

        <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
          {siteConfig.hero.title}
        </h1>

        <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-500">
          {siteConfig.hero.subtitle}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href="#reservar" className="sm:w-auto">
            <Button size="lg" className="w-full sm:w-auto">
              {siteConfig.hero.primaryCta}
            </Button>
          </a>
          <a href="#catalogo" className="sm:w-auto">
            <Button size="lg" variant="secondary" className="w-full sm:w-auto">
              {siteConfig.hero.secondaryCta}
            </Button>
          </a>
        </div>
      </div>

      {/* Tarjeta visual del hero: placeholder hasta que haya fotos reales. */}
      <div className="relative">
        <div className="aspect-[4/3] w-full rounded-[2rem] bg-gradient-to-br from-brand-200 via-brand-100 to-ink-100 p-1.5 shadow-2xl shadow-brand-600/15">
          <div className="grid size-full place-items-center rounded-[1.6rem] bg-white/70 backdrop-blur">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-500">
                Espacio para la foto principal
              </p>
              <p className="mt-2 max-w-xs px-6 text-sm text-ink-500">
                Reemplazar por la mejor foto del producto en{' '}
                <code className="rounded bg-ink-100 px-1 py-0.5 text-xs">Hero.tsx</code>
              </p>
            </div>
          </div>
        </div>

        <div className="absolute -bottom-5 -left-3 rounded-2xl border border-ink-200 bg-white px-4 py-3 shadow-xl sm:-left-6">
          <p className="text-xs font-medium text-ink-400">Primera tanda</p>
          <p className="text-sm font-extrabold text-ink-900">Vendida en 48 horas</p>
        </div>
      </div>
    </Container>
  </section>
)
