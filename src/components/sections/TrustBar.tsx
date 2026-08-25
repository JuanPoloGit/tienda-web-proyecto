import { siteConfig } from '../../config/site.config'
import { Container } from '../ui/Container'

export const TrustBar = () => (
  <div className="border-y border-ink-200 bg-ink-50">
    <Container>
      <dl className="grid grid-cols-2 divide-ink-200 sm:grid-cols-4 sm:divide-x">
        {siteConfig.trustPoints.map((point) => (
          <div key={point.label} className="px-2 py-6 text-center">
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-400">
              {point.label}
            </dt>
            <dd className="mt-1 text-sm font-extrabold text-ink-900">{point.value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  </div>
)
