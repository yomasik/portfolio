import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './globals.css'

import type { Metadata } from 'next'
import { Geist_Mono } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getTranslations } from 'next-intl/server'
import { Footer } from '@/shared/components/Footer'
import { Header } from '@/shared/components/Header'
import { ThemeProvider } from '@/shared/components/ThemeProvider'
import { site } from '@/shared/config/site'
import { defaultLocale } from '@/i18n/config'

const mono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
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
            <Header />
            <div id="main" className="flex flex-1 flex-col">
              {children}
            </div>
            <Footer />
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
