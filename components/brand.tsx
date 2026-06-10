import { cn } from '@/lib/utils'

/**
 * Geometric rack-inspired logo mark.
 * Dark navy square, two thin copper lines, one violet node.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-navy',
        className,
      )}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="6" width="16" height="2.4" rx="1.2" fill="#B87333" />
        <rect x="4" y="15.6" width="16" height="2.4" rx="1.2" fill="#B87333" />
        <rect
          x="4"
          y="10.8"
          width="16"
          height="2.4"
          rx="1.2"
          fill="#ffffff"
          fillOpacity="0.28"
        />
        <circle cx="7.2" cy="12" r="1.5" fill="#7C5CFF" />
      </svg>
    </span>
  )
}

export function BrandLockup({
  className,
  inverted = false,
}: {
  className?: string
  inverted?: boolean
}) {
  return (
    <a
      href="#top"
      className={cn('group flex items-center gap-3', className)}
      aria-label="CloudRack Systems — home"
    >
      <BrandMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading text-[15px] font-extrabold tracking-tight',
            inverted ? 'text-white' : 'text-ink',
          )}
        >
          CloudRack Systems
        </span>
        <span
          className={cn(
            'mt-1 text-[10px] font-semibold uppercase tracking-[0.18em]',
            inverted ? 'text-white/55' : 'text-muted',
          )}
        >
          IT Solutions &amp; Staffing
        </span>
      </span>
    </a>
  )
}
