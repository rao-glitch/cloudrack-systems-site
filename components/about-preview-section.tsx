import Image from 'next/image'
import { Check } from 'lucide-react'
import { about } from '@/lib/site-content'

export function AboutPreviewSection() {
  return (
    <section id="about" className="scroll-mt-24 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-border shadow-enterprise">
            <Image
              src="/images/abstract-ai-infrastructure.png"
              alt="Abstract visualization of connected enterprise technology infrastructure"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,16,29,0)_55%,rgba(6,16,29,0.55)_100%)]"
              aria-hidden="true"
            />
          </div>

          <div>
            <span className="eyebrow inline-flex items-center gap-2 text-copper">
              <span className="h-px w-7 bg-copper" aria-hidden="true" />
              {about.eyebrow}
            </span>
            <h2 className="mt-6 font-heading text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] text-ink sm:text-4xl lg:text-5xl">
              {about.headline}
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted">
              {about.paragraph}
            </p>

            <ul className="mt-9 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
              {about.values.map((value) => (
                <li key={value} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-violet/10 text-violet">
                    <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-base font-semibold text-foreground-soft">
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
