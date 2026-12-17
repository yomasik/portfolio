import career from '@content/career.ko.json'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Chip, PageSection } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'
import type { ProjectMeta } from '@/shared/lib/content'

type Company = Omit<(typeof career.companies)[number], 'chips' | 'chipsLabel'> & {
  chips?: string[]
  chipsLabel?: string
  projectSlugs?: string[]
  works?: { title: string; meta: string; text: string }[]
  moreWorks?: string[]
}

export function Companies({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('career')

  return (
    <PageSection eyebrow="Experience" title={t('companies')}>
      <div className="flex flex-col gap-6">
        {(career.companies as Company[]).map((company) => (
          <CompanyCard key={company.name} company={company} projects={projects} />
        ))}
      </div>
    </PageSection>
  )
}

function CompanyCard({ company, projects }: { company: Company; projects: ProjectMeta[] }) {
  const t = useTranslations('career')
  const linked = (company.projectSlugs ?? [])
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is ProjectMeta => Boolean(project))

  return (
    <article
      className={`flex flex-col gap-4 rounded-xl border bg-surface p-6 sm:p-7 ${company.current ? 'border-foreground' : 'border-border'}`}
    >
      <header className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-2xl font-bold">{company.name}</h3>
          <span className="text-sm text-muted">{company.period}</span>
        </div>
        <p className="text-[15px] font-medium">{company.position}</p>
      </header>
      <p className="text-[15px] leading-[1.8] text-muted">{company.summary}</p>
      {company.chips && (
        <ul className="flex flex-wrap gap-2" aria-label={company.chipsLabel}>
          {company.chips.map((chip) => (
            <li key={chip}>
              <Chip>{chip}</Chip>
            </li>
          ))}
        </ul>
      )}
      <ul className="flex list-disc flex-col gap-1 pl-5 text-[15px] leading-[1.8] text-muted">
        {company.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {linked.length > 0 && (
        <div className="flex flex-col gap-2 pt-1">
          <h4 className="text-[13px] font-normal text-muted">{t('featured')}</h4>
          <ul className="flex flex-col gap-1.5">
            {linked.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-[15px] font-medium underline-offset-4 hover:underline"
                  {...trackClick('select_project', { project: project.slug, from: 'about' })}
                >
                  {String(project.order).padStart(2, '0')} {project.title.split(' — ')[0]} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}

      {company.works && (
        <div className="flex flex-col gap-3 pt-1">
          <h4 className="text-[13px] font-normal text-muted">{t('featured')}</h4>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {company.works.map((work) => (
              <li
                key={work.title}
                className="flex flex-col gap-1.5 rounded-lg bg-surface-muted p-4"
              >
                <strong className="text-[15px]">{work.title}</strong>
                <span className="text-[13px] text-muted">{work.meta}</span>
                <span className="text-sm text-muted">{work.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {company.moreWorks && (
        <details className="group rounded-lg border border-border-subtle px-4 py-3">
          <summary className="cursor-pointer text-sm font-medium text-muted marker:text-subtle">
            {t('moreWorks', { count: company.moreWorks.length })}
          </summary>
          <ul className="mt-3 grid list-disc gap-1 pl-5 text-sm leading-[1.8] text-muted sm:grid-cols-2">
            {company.moreWorks.map((work) => (
              <li key={work}>{work}</li>
            ))}
          </ul>
        </details>
      )}
    </article>
  )
}
