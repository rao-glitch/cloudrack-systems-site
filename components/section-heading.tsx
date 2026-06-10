import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  inverted = false,
  className,
  titleClassName,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  inverted?: boolean
  className?: string
  titleClassName?: string
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            'eyebrow inline-flex items-center gap-2',
            inverted ? 'text-copper' : 'text-copper',
          )}
        >
          <span className="h-px w-6 bg-copper" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          'font-heading text-pretty text-3xl font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-4xl lg:text-5xl',
          inverted ? 'text-white' : 'text-ink',
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'max-w-2xl text-pretty text-base leading-relaxed sm:text-lg',
            inverted ? 'text-white/65' : 'text-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
