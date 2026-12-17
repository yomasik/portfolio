import career from '@content/career.ko.json'
import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { ButtonLink } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'

export function CareerCta({ hasCareerPdf }: { hasCareerPdf: boolean }) {
  const t = useTranslations('career')
  const contact = site.links.email

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-20 sm:px-8 sm:pt-24">
      <div className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-surface p-7 sm:p-10 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl leading-snug font-bold sm:text-[28px]">
            {hasCareerPdf ? career.cta : t('ctaNoPdf')}
          </h2>
          <p className="text-muted">{contact}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {hasCareerPdf && (
            <ButtonLink
              href={site.links.careerPdf}
              variant="primary"
              download
              {...trackClick('download_resume', { location: 'career_cta' })}
            >
              {t('careerPdf')}
            </ButtonLink>
          )}
          <ButtonLink href="/#projects" variant={hasCareerPdf ? 'secondary' : 'primary'}>
            {t('viewProjects')}
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
