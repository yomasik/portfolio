import Link from 'next/link'
import type { ComponentProps, ReactNode } from 'react'

/* 여러 페이지에서 쓰는 작은 UI 조각 */

type ButtonLinkProps = ComponentProps<'a'> & {
  variant?: 'primary' | 'secondary'
  external?: boolean
}

const buttonBase =
  'inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[10px] px-6 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'
const buttonVariants = {
  primary: 'bg-foreground text-background hover:opacity-90',
  secondary: 'border border-border text-foreground hover:bg-surface-muted',
}

export function ButtonLink({
  variant = 'secondary',
  external,
  className,
  href = '#',
  children,
  ...props
}: ButtonLinkProps) {
  const classes = `${buttonBase} ${buttonVariants[variant]} ${className ?? ''}`
  if (external || href.startsWith('mailto:') || href.endsWith('.pdf')) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
        {external && <span aria-hidden="true">↗</span>}
      </a>
    )
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  )
}

export function Eyebrow({ children, muted }: { children: ReactNode; muted?: boolean }) {
  return (
    <p
      className={`font-mono text-xs tracking-widest uppercase ${muted ? 'text-subtle' : 'text-accent'}`}
    >
      {children}
    </p>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-border-subtle bg-surface-muted px-2.5 py-1 text-[13px] text-muted">
      {children}
    </span>
  )
}

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-md bg-foreground px-2.5 py-1 text-xs font-bold text-background">
      {children}
    </span>
  )
}

/** 페이지 안 큰 구역: 위 여백 · 최대 폭 · 눈썹 라벨 · 제목을 통일 */
export function PageSection({
  id,
  eyebrow,
  title,
  titleHidden,
  children,
  className,
}: {
  id?: string
  eyebrow: string
  title: string
  titleHidden?: boolean
  children: ReactNode
  className?: string
}) {
  const headingId = `${id ?? eyebrow.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-title`
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-8 px-5 pt-20 sm:px-8 sm:pt-24 ${className ?? ''}`}
    >
      <div className="flex flex-col gap-3">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2
          id={headingId}
          className={titleHidden ? 'sr-only' : 'text-[28px] leading-snug font-bold sm:text-[32px]'}
        >
          {title}
        </h2>
      </div>
      {children}
    </section>
  )
}
