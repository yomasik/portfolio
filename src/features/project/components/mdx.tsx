import type { MDXComponents } from 'mdx/types'
import Image from 'next/image'
import type { ComponentProps, ReactNode } from 'react'
import { type DiagramName, diagrams } from '../diagrams'

/* 원고 MDX에서 쓰는 블록 컴포넌트 */

export function Section({
  id,
  label,
  title,
  children,
}: {
  id: string
  label: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="flex scroll-mt-32 flex-col gap-4 pt-14 lg:scroll-mt-24"
    >
      <p className="font-mono text-xs tracking-widest text-accent uppercase">{label}</p>
      <h2 id={`${id}-title`} className="text-[28px] leading-snug font-bold">
        {title}
      </h2>
      {children}
    </section>
  )
}

export function Label({ children }: { children: ReactNode }) {
  return <h3 className="pt-4 text-sm font-bold text-subtle">{children}</h3>
}

export function Cards({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">{children}</div>
}

export function Card({
  title,
  strong,
  children,
}: {
  title: string
  strong?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-xl border bg-surface p-5 text-[15px] leading-relaxed text-muted [&_p]:m-0 ${strong ? 'border-foreground' : 'border-border'}`}
    >
      <strong className="text-base text-foreground">{title}</strong>
      {children}
    </div>
  )
}

export function Flow({ steps }: { steps: { title: string; sub: string }[] }) {
  return (
    <ol className="flex flex-col gap-3 sm:flex-row sm:items-stretch" aria-label="처리 순서">
      {steps.map((step, i) => (
        <li key={step.title} className="flex flex-1 flex-col items-center gap-3 sm:flex-row">
          <div className="flex w-full flex-1 flex-col items-center gap-1 self-stretch rounded-xl border border-border bg-surface px-4 py-4 text-center">
            <strong className="text-[15px]">{step.title}</strong>
            <span className="text-[13px] text-muted">{step.sub}</span>
          </div>
          {i < steps.length - 1 && (
            <span aria-hidden="true" className="text-xl text-subtle max-sm:rotate-90 sm:rotate-0">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}

export function Decision({ q, children }: { q: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6 text-[15px] leading-[1.8] text-muted [&_p]:m-0">
      <strong className="text-[17px] leading-normal text-foreground">Q. {q}</strong>
      {children}
    </div>
  )
}

export function Diagram({ src, title, caption }: { src: string; title: string; caption: string }) {
  if (!(src in diagrams)) {
    throw new Error(`다이어그램 이미지가 없습니다: public/images/diagrams/${src}.png`)
  }
  const { width, height } = diagrams[src as DiagramName]
  const href = `/images/diagrams/${src}.png`

  return (
    <figure className="m-0 flex flex-col gap-3 rounded-xl border border-border bg-surface p-3 sm:p-4">
      {/* 클릭하면 원본 크기 이미지를 새 탭으로 연다 */}
      <a
        href={href}
        target="_blank"
        rel="noopener"
        className="block overflow-hidden rounded-lg border border-border-subtle"
        aria-label={`${title} 다이어그램 크게 보기 (새 탭)`}
      >
        <Image
          src={href}
          width={width}
          height={height}
          alt={`${title}: ${caption}`}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="h-auto w-full"
        />
      </a>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-sm">
        <span>
          <strong className="text-foreground">{title}</strong>
          <span className="text-muted"> — {caption}</span>
        </span>
        <a href={href} target="_blank" rel="noopener" className="text-accent">
          크게 보기 ↗
        </a>
      </figcaption>
    </figure>
  )
}

export function Diagrams({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>
}

export function Compare({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3">
      {children}
    </div>
  )
}

export function CompareItem({
  label,
  strong,
  children,
}: {
  label: string
  strong?: boolean
  children: ReactNode
}) {
  return (
    <div
      className={`flex min-w-0 flex-col gap-3 rounded-xl border bg-surface p-4 text-sm text-muted [&_p]:m-0 [&_pre]:text-[13px] ${strong ? 'border-foreground' : 'border-border'}`}
    >
      <span className="font-mono text-xs tracking-widest text-subtle uppercase">{label}</span>
      {children}
    </div>
  )
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <aside className="rounded-lg border border-dashed border-accent/50 bg-accent-soft px-4 py-3 text-sm text-muted [&_p]:m-0">
      {children}
    </aside>
  )
}

export function Stats({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col-reverse gap-1 rounded-xl border border-border bg-surface p-5"
        >
          <dt className="text-sm text-muted">{item.label}</dt>
          <dd className="m-0 text-[32px] leading-tight font-bold">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/* Markdown 기본 요소 */

const elements: MDXComponents = {
  p: (props: ComponentProps<'p'>) => (
    <p className="text-base leading-[1.8] text-muted" {...props} />
  ),
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="flex list-disc flex-col gap-1.5 pl-5 leading-[1.8] text-muted" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="flex list-decimal flex-col gap-2 pl-5 leading-[1.8] text-muted" {...props} />
  ),
  strong: (props: ComponentProps<'strong'>) => (
    <strong className="font-bold text-foreground" {...props} />
  ),
  a: (props: ComponentProps<'a'>) => (
    <a className="text-accent underline underline-offset-4" {...props} />
  ),
  pre: ({ className, style, ...props }: ComponentProps<'pre'>) => (
    <pre
      // Shiki가 넣는 배경색 대신 사이트 코드 배경을 쓴다
      style={{ ...style, backgroundColor: undefined }}
      className={`${className ?? ''} overflow-x-auto rounded-xl bg-code-bg p-6 font-mono text-sm leading-[1.8]`}
      tabIndex={0}
      {...props}
    />
  ),
}

export const mdxComponents: MDXComponents = {
  ...elements,
  Section,
  Label,
  Cards,
  Card,
  Flow,
  Decision,
  Diagram,
  Diagrams,
  Compare,
  CompareItem,
  Note,
  Stats,
}
