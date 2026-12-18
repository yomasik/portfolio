import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { PageSection } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'
import type { ProjectMeta } from '@/shared/lib/content'

export function ProjectCards({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('home')

  return (
    <PageSection id="projects" eyebrow="Featured Projects" title={t('projectsTitle')}>
      <ul className="border-t border-border">
        {projects.map((project) => (
          <li key={project.slug} className="border-b border-border">
            <ProjectRow project={project} />
          </li>
        ))}
      </ul>
    </PageSection>
  )
}

function ProjectRow({ project }: { project: ProjectMeta }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      {...trackClick('select_project', { project: project.slug, from: 'home_card' })}
      className="group grid gap-2 py-6 md:grid-cols-[4rem_1fr_auto] md:items-baseline md:gap-6 md:py-8"
    >
      <span className="font-mono text-sm text-subtle">
        {String(project.order).padStart(2, '0')}
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="text-xl font-bold transition-colors group-hover:text-accent md:text-2xl">
          {project.title}
        </h3>
        <p className="text-[15px] text-muted">{project.card.lead}</p>
        <p className="text-[15px] font-bold">{project.card.highlight}</p>
      </div>
      <span className="flex items-center gap-3 text-sm text-subtle">
        {project.badge}
        <span
          aria-hidden
          className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
        >
          →
        </span>
      </span>
    </Link>
  )
}
