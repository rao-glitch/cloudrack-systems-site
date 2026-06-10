import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { hero } from '@/lib/site-content'
import { CtaButton } from '@/components/cta-button'

export function HeroSection() {
  return (
    <section id="top" className="relative isolate min-h-[92vh] overflow-hidden bg-ink">
      <Image
        src="/images/enterprise-cloud-operations.png"
        alt="Enterprise network operations center with engineers monitoring live infrastructure data"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      {/* Dark editorial overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,16,29,0.94)_0%,rgba(6,16,29,0.82)_42%,rgba(6,16,29,0.42)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,16,29,0.5)_0%,rgba(6,16,29,0)_30%,rgba(6,16,29,0.85)_100%)]"
        aria-hidden="true"
      />
      <div className="grid-texture absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-5 pb-20 pt-36 sm:px-6 lg:pt-40">
        <div className="max-w-3xl">
          <span className="eyebrow inline-flex items-center gap-2 text-copper">
            <span className="h-px w-7 bg-copper" aria-hidden="true" />
            {hero.eyebrow}
          </span>

          <h1 className="mt-6 font-heading text-[2.6rem] font-extrabold leading-[0.98] tracking-[-0.045em] text-white text-shadow-soft sm:text-6xl lg:text-[5.2rem]">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/72 sm:text-lg lg:text-xl">
            {hero.subheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaButton href="#contact" variant="primary">
              {hero.primaryCta}
              <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
            </CtaButton>
            <CtaButton href="#solutions" variant="dark-secondary">
              {hero.secondaryCta}
            </CtaButton>
          </div>

          <p className="mt-8 text-sm font-medium tracking-wide text-white/55">
            {hero.supportLine}
          </p>
        </div>

        {/* Proof band */}
        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/12 pt-6">
          {hero.proofBand.map((item) => (
            <div key={item} className="flex items-center gap-2.5">
              <span className="size-1.5 rounded-full bg-copper" aria-hidden="true" />
              <span className="text-sm font-semibold text-white/80">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Caption card */}
      <div className="absolute bottom-6 right-6 hidden rounded-[14px] border border-white/14 bg-white/8 px-5 py-3 backdrop-blur-md lg:block">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-white/85">
          Cloud • AI • Infrastructure • Talent
        </span>
      </div>
    </section>
  )
}
