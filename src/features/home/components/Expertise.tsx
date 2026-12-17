import home from '@content/home.ko.json'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Eyebrow, PageSection } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'
import type { ProjectMeta } from '@/shared/lib/content'

export function Expertise({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('home')
  const bySlug = new Map(projects.map((project) => [project.slug, project]))

  return (
    <PageSection eyebrow="Expertise" title={t('expertiseTitle')}>
      <ul className="grid gap-4 md:grid-cols-3">
        {home.expertise.map((item) => (
          <li
            key={item.title}
            className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-7"
          >
            <Eyebrow muted>{item.eyebrow}</Eyebrow>
            <h3 className="text-2xl font-bold">{item.title}</h3>
            <p className="flex-1 text-[15px] leading-relaxed text-muted">{item.text}</p>
            <ul className="flex flex-wrap gap-2" aria-label={t('relatedProjects')}>
              {item.projects.map((slug) => {
                const project = bySlug.get(slug)
                if (!project) return null
                return (
                  <li key={slug}>
                    <Link
                      href={`/projects/${slug}`}
                      {...trackClick('select_project', { project: slug, from: 'expertise' })}
                      className="inline-block rounded-full border border-border-subtle bg-surface-muted px-2.5 py-1 text-[13px] text-muted hover:text-foreground"
                    >
                      {String(project.order).padStart(2, '0')} {project.title.split(' — ')[0]}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
