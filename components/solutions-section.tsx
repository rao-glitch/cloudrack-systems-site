import Image from 'next/image'
import { solutions } from '@/lib/site-content'
import { SectionHeading } from '@/components/section-heading'

export function SolutionsSection() {
  return (
    <section id="solutions" className="scroll-mt-24 bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <SectionHeading
            eyebrow={solutions.eyebrow}
            title={solutions.headline}
            titleClassName="lg:text-[3.4rem] lg:leading-[1.0]"
          />
          <p className="text-pretty text-lg leading-relaxed text-muted">
            {solutions.paragraph}
          </p>
        </div>

        {/* Large dark editorial panel with image */}
        <div className="relative mt-14 overflow-hidden rounded-[20px] border border-border">
          <div className="relative grid grid-cols-1 lg:grid-cols-2">
            <div className="relative min-h-[280px] lg:min-h-[420px]">
              <Image
                src="/images/data-center-infrastructure.png"
                alt="Modern data center server room with illuminated infrastructure racks"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,16,29,0.35),rgba(6,16,29,0.65))]"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col justify-center bg-ink p-8 sm:p-12">
              <span className="eyebrow text-copper">Solution Areas</span>
              <p className="mt-4 text-pretty text-xl font-semibold leading-relaxed text-white/85 sm:text-2xl">
                From complexity to execution — across the full delivery lifecycle.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-white/12 bg-white/12 sm:grid-cols-3">
                {solutions.areas.map((area) => (
                  <div
                    key={area}
                    className="enterprise-transition flex items-center justify-center bg-ink px-3 py-5 text-center hover:bg-sapphire"
                  >
                    <span className="font-heading text-sm font-bold tracking-tight text-white">
                      {area}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
