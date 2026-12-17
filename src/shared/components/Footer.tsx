import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { trackClick } from '@/shared/lib/analytics'

export function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="mt-24 border-t border-border-subtle">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-8 text-sm text-subtle sm:px-8">
        <p>© 2026 {site.name}</p>
        {site.links.email && (
          <a
            href={`mailto:${site.links.email}`}
            className="hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            {...trackClick('click_contact', { method: 'email', location: 'footer' })}
          >
            {t('email')}
          </a>
        )}
      </div>
    </footer>
  )
}
