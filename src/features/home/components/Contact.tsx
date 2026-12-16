import home from '@content/home.ko.json'
import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { ButtonLink, Eyebrow } from '@/shared/components/ui'

export function Contact({ hasResume }: { hasResume: boolean }) {
  const t = useTranslations('home')
  const githubLabel = site.links.github.replace(/^https?:\/\//, '')

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-6 px-5 pt-20 sm:px-8 sm:pt-24"
    >
      <Eyebrow>Contact</Eyebrow>
      <div className="flex flex-col justify-between gap-6 rounded-xl border border-border bg-surface p-7 sm:p-10 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-2">
          <h2 id="contact-title" className="text-[28px] leading-snug font-bold sm:text-[32px]">
            {home.contact.title}
          </h2>
          <p className="text-muted">{home.contact.text}</p>
          <p className="text-muted">
            {[site.links.email, githubLabel].filter(Boolean).join(' · ')}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {site.links.email && (
            <ButtonLink href={`mailto:${site.links.email}`} variant="primary">
              {t('sendEmail')}
            </ButtonLink>
          )}
          <ButtonLink
            href={site.links.github}
            external
            variant={site.links.email ? 'secondary' : 'primary'}
          >
            GitHub
          </ButtonLink>
          {hasResume && (
            <ButtonLink href={site.links.resume} download>
              {t('resume')}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  )
}
