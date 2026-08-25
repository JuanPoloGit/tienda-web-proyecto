import { siteConfig } from '../../config/site.config'
import { Container } from '../ui/Container'

const year = new Date().getFullYear()

export const Footer = () => (
  <footer className="border-t border-ink-200 bg-ink-50">
    <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
      <div className="max-w-sm">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">
            {siteConfig.brandName.slice(0, 1)}
          </span>
          <span className="text-base font-extrabold tracking-tight text-ink-900">
            {siteConfig.brandName}
          </span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-500">{siteConfig.tagline}</p>
        <p className="mt-2 text-sm text-ink-500">{siteConfig.contact.city}</p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink-400">Contacto</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                className="font-semibold text-ink-700 transition hover:text-brand-600"
                href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-ink-700 transition hover:text-brand-600"
                href={`mailto:${siteConfig.contact.email}`}
              >
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-ink-400">Redes</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                className="font-semibold text-ink-700 transition hover:text-brand-600"
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                className="font-semibold text-ink-700 transition hover:text-brand-600"
                href={siteConfig.contact.tiktok}
                target="_blank"
                rel="noreferrer"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>
    </Container>

    <div className="border-t border-ink-200">
      <Container className="flex flex-col gap-1 py-5 text-xs text-ink-400 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {siteConfig.brandName}. Todos los derechos reservados.
        </p>
        <p className="font-semibold text-brand-600">
          Maqueta v0 — datos de ejemplo, sin backend conectado.
        </p>
      </Container>
    </div>
  </footer>
)
