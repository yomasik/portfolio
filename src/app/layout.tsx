import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'

import { GoogleAnalytics } from '@next/third-parties/google'
import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { AnalyticsListener } from '@/shared/components/AnalyticsListener'
import { Footer } from '@/shared/components/Footer'
import { Header } from '@/shared/components/Header'
import { JsonLd } from '@/shared/components/JsonLd'
import { SectionLinkHandler } from '@/shared/components/SectionLinkHandler'
import { ThemeProvider } from '@/shared/components/ThemeProvider'
import { site } from '@/shared/config/site'
import { defaultLocale } from '@/i18n/config'
import { isProduction, personId, websiteId } from '@/shared/lib/seo'

const mono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.title,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  // 미리보기 배포가 검색에 잡히지 않게 상용에서만 색인 허용
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: { siteName: site.title, locale: site.locale, type: 'website' },
  twitter: { card: 'summary_large_image' },
}

/** 모든 페이지 공통 구조화 데이터: 사이트와 사람 */
const siteJsonLd = {
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: site.url,
      name: site.title,
      inLanguage: 'ko-KR',
      author: { '@id': personId },
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      jobTitle: site.role,
      url: site.url,
      email: `mailto:${site.links.email}`,
      worksFor: { '@type': 'Organization', name: '데이터유니버스' },
      knowsAbout: site.knowsAbout,
    },
  ],
}

export default async function RootLayout({ children }: LayoutProps<'/'>) {
  const t = await getTranslations('common')

  return (
    // next-themes가 브라우저에서 class를 붙이므로 hydration 경고를 막는다
    <html
      lang={defaultLocale}
      className={`${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider>
          <ThemeProvider>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
            >
              {t('skipToContent')}
            </a>
            <JsonLd data={siteJsonLd} />
            <Header />
            <div id="main" className="flex flex-1 flex-col">
              {children}
            </div>
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
        <AnalyticsListener />
        <SectionLinkHandler />
      </body>
      {/* 미리보기 · 로컬 방문이 통계에 섞이지 않게 상용에서만 GA를 붙인다 */}
      {isProduction && site.gaId && <GoogleAnalytics gaId={site.gaId} />}
    </html>
  )
}
