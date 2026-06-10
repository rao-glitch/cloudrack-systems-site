import { ArrowRight, MapPin, Phone } from 'lucide-react'
import { contactInfo, finalCta } from '@/lib/site-content'
import { CtaButton } from '@/components/cta-button'

export function FinalCtaSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-background-alt">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <div className="relative isolate overflow-hidden rounded-[24px] border border-white/10 bg-ink px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
          <div className="grid-texture absolute inset-0 opacity-50" aria-hidden="true" />
          <div
            className="absolute inset-0 bg-[radial-gradient(120%_120%_at_85%_15%,rgba(111,61,255,0.18),transparent_55%)]"
            aria-hidden="true"
          />

          <div className="relative max-w-4xl">
            <span className="eyebrow inline-flex items-center gap-2 text-copper">
              <span className="h-px w-7 bg-copper" aria-hidden="true" />
              Contact
            </span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.04] tracking-[-0.04em] text-white sm:text-4xl lg:text-[3.4rem]">
              {finalCta.headline}
            </h2>
            <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/70">
              {finalCta.paragraph}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <CtaButton href="#contact" variant="primary" className="border-white/20 bg-white text-ink hover:bg-white/90">
                {finalCta.primary}
                <ArrowRight className="size-4" strokeWidth={2} aria-hidden="true" />
              </CtaButton>
              <CtaButton href="#contact" variant="dark-secondary">
                {finalCta.secondary}
              </CtaButton>
            </div>

            <div className="mt-10 grid max-w-3xl grid-cols-1 gap-3 border-t border-white/12 pt-8 sm:grid-cols-2">
              <div className="flex gap-4 rounded-[14px] border border-white/12 bg-white/5 p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-white/12 bg-white/8 text-copper">
                  <MapPin className="size-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                    {contactInfo.office.label}
                  </h3>
                  <address className="mt-3 not-italic text-sm font-medium leading-relaxed text-white/78">
                    {contactInfo.office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              <div className="flex gap-4 rounded-[14px] border border-white/12 bg-white/5 p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-white/12 bg-white/8 text-copper">
                  <Phone className="size-4" strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-white/45">
                    {contactInfo.phone.label}
                  </h3>
                  <a
                    href={contactInfo.phone.href}
                    className="enterprise-transition mt-3 inline-flex text-sm font-bold leading-relaxed text-white/85 hover:text-white"
                  >
                    {contactInfo.phone.display}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
