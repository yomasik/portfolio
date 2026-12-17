import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { diagrams, type DiagramName } from '@/features/project/diagrams'
import { Badge, Chip, PageSection } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'
import type { ProjectMeta } from '@/shared/lib/content'

export function ProjectCards({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('home')

  return (
    <PageSection id="projects" eyebrow="Featured Projects" title={t('projectsTitle')}>
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </PageSection>
  )
}

function ProjectCard({ project }: { project: ProjectMeta }) {
  const number = String(project.order).padStart(2, '0')
  const thumb = diagrams[project.thumbnail as DiagramName]

  return (
    <Link
      href={`/projects/${project.slug}`}
      {...trackClick('select_project', { project: project.slug, from: 'home_card' })}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors hover:border-foreground"
    >
      <div className="relative aspect-video overflow-hidden border-b border-border-subtle bg-surface-muted">
        {thumb && (
          <Image
            src={`/images/diagrams/${project.thumbnail}.png`}
            width={thumb.width}
            height={thumb.height}
            alt=""
            sizes="(min-width: 768px) 560px, 100vw"
            className="h-full w-full object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs tracking-widest text-subtle uppercase">
            Project {number}
          </span>
          <Badge>{project.badge}</Badge>
        </div>
        <h3 className="text-2xl font-bold">{project.title}</h3>
        <p className="text-[15px] text-muted">{project.card.lead}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
        <p className="mt-auto pt-1 text-[15px] font-bold">→ {project.card.highlight}</p>
      </div>
    </Link>
  )
}
