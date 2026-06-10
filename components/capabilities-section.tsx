import { capabilities } from '@/lib/capabilities'
import { CapabilityCard } from '@/components/capability-card'
import { SectionHeading } from '@/components/section-heading'

export function CapabilitiesSection() {
  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-border bg-background-alt">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="Capabilities"
          title="Capabilities built around business-critical technology outcomes."
          description="Every engagement is measured by the business problem it solves and the outcome it delivers — not the tools behind it."
          className="max-w-3xl"
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((capability) => (
            <CapabilityCard key={capability.id} capability={capability} />
          ))}
        </div>
      </div>
    </section>
  )
}
