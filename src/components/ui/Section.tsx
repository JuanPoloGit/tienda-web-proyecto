import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Container } from './Container'

interface SectionProps {
  id?: string
  eyebrow?: string
  title?: string
  description?: string
  children: ReactNode
  className?: string
  centered?: boolean
}

export const Section = ({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  centered = false,
}: SectionProps) => (
  <section id={id} className={cn('scroll-mt-20 py-16 sm:py-24', className)}>
    <Container>
      {(eyebrow || title || description) && (
        <header className={cn('mb-10 max-w-2xl', centered && 'mx-auto text-center')}>
          {eyebrow && (
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-600">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
              {title}
            </h2>
          )}
          {description && <p className="mt-4 text-base leading-relaxed text-ink-500">{description}</p>}
        </header>
      )}
      {children}
    </Container>
  </section>
)
