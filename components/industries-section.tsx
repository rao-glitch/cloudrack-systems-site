import { industries } from '@/lib/site-content'
import { SectionHeading } from '@/components/section-heading'

export function IndustriesSection() {
  return (
    <section id="industries" className="scroll-mt-24 border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow={industries.eyebrow}
          title={industries.headline}
          description={industries.paragraph}
          className="max-w-3xl"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.environments.map((env, i) => (
            <article
              key={env.title}
              className="enterprise-transition group flex flex-col justify-between rounded-[16px] border border-border bg-surface p-7 shadow-soft hover:border-border-strong"
            >
              <span className="font-mono text-xs font-semibold tracking-widest text-muted/60">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="mt-6">
                <h3 className="font-heading text-lg font-bold leading-tight text-ink">
                  {env.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {env.description}
                </p>
              </div>
              <span
                className="mt-6 h-1 w-10 rounded-full bg-copper enterprise-transition group-hover:w-16"
                aria-hidden="true"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
