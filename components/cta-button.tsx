import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'dark-secondary' | 'ghost-light'

const base =
  'enterprise-transition inline-flex items-center justify-center gap-2 rounded-[10px] px-[22px] py-[14px] text-sm font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus'

const variants: Record<Variant, string> = {
  primary:
    'bg-ink text-white border border-[rgba(212,175,55,0.34)] hover:bg-sapphire hover:border-[rgba(212,175,55,0.55)]',
  secondary:
    'bg-transparent text-ink border border-[rgba(31,41,55,0.22)] hover:border-[rgba(31,41,55,0.5)] hover:bg-white',
  'dark-secondary':
    'bg-transparent text-white border border-[rgba(255,255,255,0.26)] hover:border-white/60 hover:bg-white/5',
  'ghost-light':
    'bg-white text-ink border border-[rgba(31,41,55,0.16)] hover:border-[rgba(31,41,55,0.4)] shadow-soft',
}

export function CtaButton({
  href,
  children,
  variant = 'primary',
  className,
}: {
  href: string
  children: React.ReactNode
  variant?: Variant
  className?: string
}) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
    </Link>
  )
}
