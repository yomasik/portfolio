import home from '@content/home.ko.json'
import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { ButtonLink, Eyebrow } from '@/shared/components/ui'
import { trackClick } from '@/shared/lib/analytics'

export function Hero() {
  const t = useTranslations('home')

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="mx-auto flex w-full max-w-6xl scroll-mt-20 flex-col gap-6 px-5 pt-20 sm:px-8 sm:pt-28"
    >
      <Eyebrow>{site.role}</Eyebrow>
      <h1
        id="hero-title"
        className="max-w-4xl text-4xl leading-tight font-bold whitespace-pre-line sm:text-[56px] sm:leading-[1.25]"
      >
        {home.hero.title}
      </h1>
      <p className="max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">{home.hero.lead}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <ButtonLink href="/#projects" variant="primary">
          {t('viewProjects')}
        </ButtonLink>
        {site.links.email && (
          <ButtonLink
            href={`mailto:${site.links.email}`}
            {...trackClick('click_contact', { method: 'email', location: 'hero' })}
          >
            {t('email')}
          </ButtonLink>
        )}
      </div>
    </section>
  )
}
