import career from '@content/career.ko.json'
import { useTranslations } from 'next-intl'

export function Timeline() {
  const t = useTranslations('career')

  return (
    <section aria-label={t('timeline')} className="mx-auto w-full max-w-6xl px-5 pt-14 sm:px-8">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-7">
        {/* 막대 길이는 근무 기간 비율 */}
        <div aria-hidden="true" className="flex h-3 overflow-hidden rounded-full">
          {career.timeline.map((item) => (
            <div
              key={item.role}
              style={{ flexGrow: item.months }}
              className={item.current ? 'bg-foreground' : 'bg-border'}
            />
          ))}
        </div>
        <ol className="grid gap-4 sm:grid-cols-2">
          {career.timeline.map((item) => (
            <li key={item.role} className="flex flex-col gap-1">
              <span className="text-[13px] text-muted">{item.period}</span>
              <strong className="text-lg">{item.role}</strong>
              <span className="text-[15px] text-muted">{item.where}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
