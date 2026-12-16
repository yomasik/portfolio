import career from '@content/career.ko.json'
import { useTranslations } from 'next-intl'
import { PageSection } from '@/shared/components/ui'

export function OtherWork() {
  const t = useTranslations('career')

  return (
    <PageSection eyebrow="Other Work" title={t('others')}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {career.others.map((group) => (
          <li
            key={group.title}
            className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-6"
          >
            <h3 className="text-[17px] font-bold">{group.title}</h3>
            <ul className="flex list-disc flex-col gap-1 pl-5 text-sm leading-[1.8] text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </PageSection>
  )
}
