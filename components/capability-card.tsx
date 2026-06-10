import { Check } from 'lucide-react'
import type { Capability } from '@/lib/capabilities'
import { cn } from '@/lib/utils'

export function CapabilityCard({ capability }: { capability: Capability }) {
  const { title, description, outcomes, index, featured, icon: Icon } = capability

  return (
    <article
      className={cn(
        'enterprise-transition group flex flex-col rounded-[16px] border p-7 sm:p-8',
        featured
          ? 'border-white/12 bg-ink shadow-enterprise'
          : 'border-border bg-surface shadow-soft hover:border-border-strong',
      )}
    >
      <div className="flex items-center justify-between">
        <span
          className={cn(
            'inline-flex size-11 items-center justify-center rounded-[12px] border',
            featured
              ? 'border-white/14 bg-white/8 text-copper'
              : 'border-border bg-background-alt text-sapphire',
          )}
        >
          <Icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
        </span>
        <span
          className={cn(
            'font-mono text-xs font-semibold tracking-widest',
            featured ? 'text-white/40' : 'text-muted/60',
          )}
        >
          {index}
        </span>
      </div>

      <h3
        className={cn(
          'mt-6 font-heading text-xl font-bold leading-tight tracking-tight',
          featured ? 'text-white' : 'text-ink',
        )}
      >
        {title}
      </h3>

      <p
        className={cn(
          'mt-3 text-pretty text-sm leading-relaxed',
          featured ? 'text-white/65' : 'text-muted',
        )}
      >
        {description}
      </p>

      <ul className="mt-6 flex flex-col gap-2.5 border-t pt-5"
        style={{ borderColor: featured ? 'rgba(255,255,255,0.12)' : 'var(--border)' }}
      >
        {outcomes.map((outcome) => (
          <li key={outcome} className="flex items-start gap-2.5">
            <Check
              className={cn('mt-0.5 size-4 shrink-0', featured ? 'text-copper' : 'text-violet')}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span
              className={cn(
                'text-sm font-medium',
                featured ? 'text-white/80' : 'text-foreground-soft',
              )}
            >
              {outcome}
            </span>
          </li>
        ))}
      </ul>
    </article>
  )
}
