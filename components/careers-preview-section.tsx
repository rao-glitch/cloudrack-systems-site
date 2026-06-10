import { ArrowRight } from 'lucide-react'
import { careers } from '@/lib/site-content'
import { CtaButton } from '@/components/cta-button'

export function CareersPreviewSection() {
  return (
    <section id="careers" className="scroll-mt-24 border-t border-border bg-background-alt">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <div className="rounded-[20px] border border-border bg-surface p-8 shadow-soft sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16">
            <div>
              <span className="eyebrow inline-flex items-center gap-2 text-copper">
                <span className="h-px w-7 bg-copper" aria-hidden="true" />
                {careers.eyebrow}
              </span>
              <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.05] tracking-[-0.035em] text-ink sm:text-4xl">
                {careers.headline}
              </h2>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted">
                {careers.paragraph}
              </p>
            </div>

            <div className="flex flex-col gap-5 lg:items-end">
              <CtaButton href="#contact" variant="primary">
                {careers.cta}
                <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
              </CtaButton>
              <p className="max-w-sm text-pretty text-sm leading-relaxed text-muted lg:text-right">
                {careers.secondary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
