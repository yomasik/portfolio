import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'

export function Footer() {
  const t = useTranslations('footer')

  return (
    <footer className="mt-24 border-t border-border-subtle">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-subtle sm:px-8">
        <p>
          © {site.name} · {t('builtWith')}
        </p>
        <p>{t('analytics')}</p>
      </div>
    </footer>
  )
}
