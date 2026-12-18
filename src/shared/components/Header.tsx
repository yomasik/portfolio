import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { href: '/#projects', key: 'projects' },
  { href: '/about', key: 'about' },
  { href: '/#contact', key: 'contact' },
] as const

export function Header() {
  const t = useTranslations('nav')

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-3 sm:px-8">
        {/* 메인 맨 위(Hero)로 부드럽게 스크롤 — SectionLinkHandler가 처리 */}
        <Link href="/#hero" className="shrink-0 py-2">
          {/* 흰 글자 · 투명 배경 SVG라 라이트 모드에서는 검은색으로 반전 */}
          <Image
            {...site.logo}
            alt={site.logo.alt}
            loading="eager"
            className="h-3.5 w-auto invert sm:h-5 dark:invert-0"
          />
        </Link>
        <div className="flex items-center gap-1 sm:gap-6">
          <nav aria-label={t('label')}>
            <ul className="flex items-center text-sm sm:gap-4 sm:text-[15px]">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="rounded-md px-1.5 py-2 text-muted transition-colors hover:text-foreground sm:px-2"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
