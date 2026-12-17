import Link from 'next/link'
import { trackClick } from '@/shared/lib/analytics'
import type { ProjectMeta } from '@/shared/lib/content'

type Props = { meta: ProjectMeta; projects: ProjectMeta[] }

export function ProjectNav({ meta, projects }: Props) {
  const bySlug = new Map(projects.map((project) => [project.slug, project]))
  const related = meta.related.flatMap((item) => {
    const project = bySlug.get(item.slug)
    return project ? [{ ...item, project }] : []
  })
  const index = projects.findIndex((project) => project.slug === meta.slug)
  const next = projects[index + 1]

  if (related.length === 0 && !next) return null

  return (
    <section aria-labelledby="project-nav-title" className="flex flex-col gap-4 pt-14">
      <h2
        id="project-nav-title"
        className="font-mono text-xs tracking-widest text-accent uppercase"
      >
        관련 프로젝트 · 다음
      </h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
        {related.map(({ project, reason }) => (
          <ProjectLink
            key={project.slug}
            project={project}
            caption={`관련 · ${reason}`}
            from="related"
          />
        ))}
        {next && <ProjectLink project={next} caption="다음 프로젝트 →" from="nav" alignEnd />}
      </div>
    </section>
  )
}

function ProjectLink({
  project,
  caption,
  from,
  alignEnd,
}: {
  project: ProjectMeta
  caption: string
  from: 'related' | 'nav'
  alignEnd?: boolean
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      {...trackClick('select_project', { project: project.slug, from })}
      className={`flex flex-col gap-1 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-foreground ${alignEnd ? 'items-end text-right' : ''}`}
    >
      <span className="text-[13px] text-muted">{caption}</span>
      <strong className="text-[17px]">
        {String(project.order).padStart(2, '0')} {project.title}
      </strong>
    </Link>
  )
}
