import type { Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { ButtonLink, Eyebrow } from '@/shared/components/ui'

export const metadata: Metadata = { title: '페이지를 찾을 수 없습니다', robots: { index: false } }

export default function NotFound() {
  const t = useTranslations('notFound')

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-28 sm:px-8 sm:py-36">
      <Eyebrow>404</Eyebrow>
      <h1 className="text-4xl leading-tight font-bold sm:text-5xl">{t('title')}</h1>
      <p className="max-w-2xl text-lg leading-relaxed text-muted">{t('text')}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <ButtonLink href="/" variant="primary">
          {t('home')}
        </ButtonLink>
        <ButtonLink href="/#projects">{t('projects')}</ButtonLink>
      </div>
    </main>
  )
}
