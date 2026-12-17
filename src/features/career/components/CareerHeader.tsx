import career from '@content/career.ko.json'
import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { ButtonLink } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'

export function CareerHeader({
  hasResume,
  hasCareerPdf,
}: {
  hasResume: boolean
  hasCareerPdf: boolean
}) {
  const t = useTranslations('career')

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 pt-20 sm:px-8 sm:pt-24">
      <h1 className="text-4xl leading-tight font-bold sm:text-5xl">{t('title')}</h1>
      <p className="max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{career.intro}</p>
      {(hasResume || hasCareerPdf) && (
        <div className="flex flex-wrap gap-3">
          {hasResume && (
            <ButtonLink href={site.links.resume} variant="primary" download>
              {t('resume')}
            </ButtonLink>
          )}
          {hasCareerPdf && (
            <ButtonLink
              href={site.links.careerPdf}
              download
              {...trackClick('download_resume', { location: 'career' })}
            >
              {t('careerPdf')}
            </ButtonLink>
          )}
        </div>
      )}
    </div>
  )
}
