import Link from 'next/link'
import type { ProjectMeta } from '@/shared/lib/content'

export function ProjectHeader({ meta }: { meta: ProjectMeta }) {
  const number = String(meta.order).padStart(2, '0')

  return (
    <div className="flex flex-col gap-6">
      <Link href="/#projects" className="w-fit text-sm text-muted hover:text-foreground">
        ← Projects / {number}
      </Link>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs tracking-widest text-subtle uppercase">
          Project {number}
        </span>
        <span className="rounded-md bg-foreground px-2.5 py-1 text-xs font-bold text-background">
          {meta.badge}
        </span>
        {meta.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border-subtle bg-surface-muted px-2.5 py-1 text-[13px] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
      <h1 className="text-4xl leading-tight font-bold sm:text-5xl">{meta.title}</h1>
      <p className="text-lg leading-relaxed text-muted sm:text-xl">{meta.lead}</p>
    </div>
  )
}
