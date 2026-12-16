import { useTranslations } from 'next-intl'

export default function HomePage() {
  const t = useTranslations('home')

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-6 px-5 py-24 sm:px-8">
      <p className="font-mono text-xs tracking-widest text-accent uppercase">{t('heroLabel')}</p>
      <h1 className="text-4xl leading-tight font-bold whitespace-pre-line sm:text-5xl">
        {t('heroTitle')}
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">{t('heroLead')}</p>
    </main>
  )
}
