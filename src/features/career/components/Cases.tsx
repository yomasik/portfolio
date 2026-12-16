import career from '@content/career.ko.json'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { Diagram } from '@/features/project/components/mdx'
import { PageSection } from '@/shared/components/ui'

type Case = (typeof career.cases)[number] & {
  badge?: string
  note?: string
  link?: { href: string; label: string }
  diagrams?: { src: string; title: string; caption: string }[]
  steps: { label: string; text: string; strong?: boolean }[]
}

export function Cases() {
  const t = useTranslations('career')

  return (
    <PageSection eyebrow="Problem Solving" title={t('cases')}>
      <div className="flex flex-col gap-6">
        {(career.cases as Case[]).map((item) => (
          <article
            key={item.title}
            className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 sm:p-7"
          >
            <header className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-xl font-bold">{item.title}</h3>
                {item.badge && (
                  <span className="rounded-md border border-dashed border-subtle px-2.5 py-1 text-xs font-bold text-muted">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-sm text-muted">{item.meta}</span>
            </header>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
              {item.steps.map((step) => (
                <li
                  key={step.label}
                  className={`flex flex-col gap-1.5 rounded-lg p-4 ${step.strong ? 'bg-foreground text-background' : 'bg-surface-muted'}`}
                >
                  <span
                    className={`text-xs font-bold ${step.strong ? 'opacity-70' : 'text-subtle'}`}
                  >
                    {step.label}
                  </span>
                  <span className={`text-[15px] leading-[1.7] ${step.strong ? '' : 'text-muted'}`}>
                    {step.text}
                  </span>
                </li>
              ))}
            </ol>
            {item.diagrams?.map((diagram) => (
              <Diagram key={diagram.src} {...diagram} />
            ))}
            {item.note && <p className="text-sm text-muted">{item.note}</p>}
            {item.link && (
              <Link href={item.link.href} className="w-fit text-sm text-accent">
                {item.link.label} →
              </Link>
            )}
          </article>
        ))}
      </div>
    </PageSection>
  )
}
