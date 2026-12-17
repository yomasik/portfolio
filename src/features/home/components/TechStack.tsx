import home from '@content/home.ko.json'
import { useTranslations } from 'next-intl'
import { PageSection } from '@/shared/components/ui'
import type { ProjectMeta } from '@/shared/lib/content'

export function TechStack({ projects }: { projects: ProjectMeta[] }) {
  const t = useTranslations('home')
  const numberOf = new Map(
    projects.map((project) => [project.slug, String(project.order).padStart(2, '0')]),
  )

  return (
    <PageSection eyebrow="Tech Stack" title={t('stackTitle')}>
      <dl className="rounded-xl border border-border bg-surface">
        {home.stack.map((group) => (
          <div
            key={group.group}
            className="flex flex-col gap-3 border-b border-border-subtle px-6 py-5 last:border-b-0 sm:flex-row sm:items-center sm:gap-6 sm:px-7"
          >
            <dt className="shrink-0 text-[15px] font-bold sm:w-48">{group.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const used = item.projects.map((slug) => numberOf.get(slug)).filter(Boolean)
                  return (
                    <li key={item.name}>
                      <StackChip
                        name={item.name}
                        usedIn={used.length > 0 ? `${t('usedIn')} ${used.join(', ')}` : undefined}
                      />
                    </li>
                  )
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <p className="px-1 text-sm text-muted">
        <span className="font-bold text-foreground">{t('foundation')}</span>{' '}
        {home.foundation.join(' · ')}
      </p>
    </PageSection>
  )
}

/** 사용한 프로젝트 번호를 마우스를 올리거나 포커스하면 보여 준다 */
function StackChip({ name, usedIn }: { name: string; usedIn?: string }) {
  const chip =
    'inline-block rounded-full border border-border-subtle bg-surface-muted px-2.5 py-1 text-[13px] text-muted'
  if (!usedIn) return <span className={chip}>{name}</span>

  return (
    <span
      tabIndex={0}
      className={`group relative ${chip} cursor-default outline-accent focus-visible:outline-2 focus-visible:outline-offset-2`}
    >
      {name}
      <span className="sr-only"> ({usedIn})</span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 rounded-md bg-foreground px-2 py-1 text-xs whitespace-nowrap text-background opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        {usedIn}
      </span>
    </span>
  )
}
