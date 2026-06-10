import { engagementModels } from '@/lib/site-content'
import { SectionHeading } from '@/components/section-heading'

export function EngagementModelsSection() {
  return (
    <section
      id="engagement-models"
      className="scroll-mt-24 border-t border-border bg-background-alt"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow={engagementModels.eyebrow}
          title={engagementModels.headline}
          className="max-w-3xl"
        />

        <div className="mt-12 flex flex-col">
          {engagementModels.models.map((model) => (
            <div
              key={model.index}
              className="enterprise-transition group grid grid-cols-1 gap-4 border-t border-border py-8 last:border-b sm:grid-cols-[auto_1fr] sm:gap-10 sm:py-10"
            >
              <span className="font-heading text-3xl font-extrabold tracking-tight text-violet sm:text-4xl">
                {model.index}
              </span>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1.4fr] lg:items-center lg:gap-12">
                <h3 className="font-heading text-xl font-bold tracking-tight text-ink sm:text-2xl">
                  {model.title}
                </h3>
                <p className="text-pretty text-base leading-relaxed text-muted">
                  {model.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
