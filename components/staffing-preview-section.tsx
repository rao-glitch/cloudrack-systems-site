import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { staffing } from '@/lib/site-content'
import { CtaButton } from '@/components/cta-button'

export function StaffingPreviewSection() {
  return (
    <section id="staffing" className="relative isolate scroll-mt-24 overflow-hidden bg-ink">
      <Image
        src="/images/technology-team.png"
        alt="Enterprise technology team collaborating in a modern office"
        fill
        sizes="100vw"
        className="object-cover object-center opacity-30"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,16,29,0.96)_0%,rgba(6,16,29,0.86)_50%,rgba(6,16,29,0.7)_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <span className="eyebrow inline-flex items-center gap-2 text-copper">
              <span className="h-px w-7 bg-copper" aria-hidden="true" />
              {staffing.eyebrow}
            </span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
              {staffing.headline}
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/70">
              {staffing.paragraph}
            </p>

            <div className="mt-9">
              <CtaButton href="#contact" variant="primary">
                {staffing.cta}
                <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
              </CtaButton>
            </div>

            <div className="mt-10 border-t border-white/12 pt-8">
              <span className="eyebrow text-white/45">Engagement models</span>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {staffing.models.map((model) => (
                  <span
                    key={model}
                    className="rounded-full border border-white/16 bg-white/5 px-4 py-2 text-sm font-medium text-white/80"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px self-start overflow-hidden rounded-[16px] border border-white/12 bg-white/12 sm:grid-cols-2">
            {staffing.categories.map((category) => (
              <div
                key={category}
                className="enterprise-transition flex items-center gap-3 bg-ink p-6 hover:bg-sapphire"
              >
                <span className="size-2 rounded-full bg-copper" aria-hidden="true" />
                <span className="font-heading text-base font-bold text-white">
                  {category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
