import home from '@content/home.ko.json'
import { useTranslations } from 'next-intl'
import { PageSection } from '@/shared/components/ui'

export function Summary() {
  const t = useTranslations('home')

  return (
    <PageSection eyebrow="Summary" title={t('summaryTitle')} titleHidden>
      <dl className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {home.summary.stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse gap-2 rounded-xl border border-border bg-surface p-5 sm:p-7"
          >
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="text-3xl font-bold sm:text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-lg leading-relaxed">{home.summary.text}</p>
    </PageSection>
  )
}
