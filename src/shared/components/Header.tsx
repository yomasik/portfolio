import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { site } from '@/shared/config/site'
import { ThemeToggle } from './ThemeToggle'

const navItems = [
  { href: '/#projects', key: 'projects' },
  { href: '/career', key: 'career' },
  { href: '/#contact', key: 'contact' },
] as const

export function Header() {
  const t = useTranslations('nav')

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-background/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="shrink-0 text-base font-bold whitespace-nowrap sm:text-lg">
          <span className="sm:hidden">{site.name}</span>
          <span className="hidden sm:inline">{site.role}</span>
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
