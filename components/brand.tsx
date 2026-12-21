import Image from 'next/image'
import { cn } from '@/lib/utils'
import cloudrackLogo from '@/public/images/cloudrack-logo.png'

export function BrandMark({ className }: { className?: string }) {
  return (
    <Image
      src={cloudrackLogo}
      alt=""
      sizes="(min-width: 640px) 80px, 68px"
      unoptimized={false}
      priority
      className={cn(
        'block h-auto w-[68px] shrink-0 object-contain sm:w-[80px]',
        className,
      )}
    />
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
      className={cn('group flex shrink-0 items-center gap-2 sm:gap-3', className)}
      aria-label="CloudRack Systems — home"
    >
      <BrandMark />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-heading whitespace-nowrap text-[13px] font-extrabold tracking-tight sm:text-[15px]',
            inverted ? 'text-white' : 'text-ink',
          )}
        >
          CloudRack Systems
        </span>
        <span
          className={cn(
            'mt-1 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.14em] sm:text-[10px] sm:tracking-[0.18em]',
            inverted ? 'text-white/55' : 'text-muted',
          )}
        >
          IT Solutions &amp; Staffing
        </span>
      </span>
    </a>
  )
}
