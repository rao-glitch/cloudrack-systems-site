import { trustStrip } from '@/lib/site-content'

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:py-16">
        <p className="max-w-3xl text-balance text-lg font-medium leading-relaxed text-foreground-soft sm:text-xl">
          {trustStrip.copy}
        </p>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[14px] border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {trustStrip.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="enterprise-transition flex flex-col gap-2 bg-surface p-6 hover:bg-background-alt"
            >
              <span
                className="h-1 w-8 rounded-full bg-copper"
                aria-hidden="true"
              />
              <h3 className="mt-2 font-heading text-base font-bold text-ink">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
