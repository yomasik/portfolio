'use client'

import { useEffect, useRef, useState } from 'react'
import type { TocItem } from '@/shared/lib/content'

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    // 화면 위쪽 30% 안에 들어온 섹션을 현재 섹션으로 본다
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActive(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [items])

  // 모바일 가로 탭: 현재 섹션 탭이 보이도록 목록만 가로로 스크롤 (페이지는 움직이지 않음)
  useEffect(() => {
    const list = listRef.current
    const current = list?.querySelector<HTMLElement>('[aria-current]')
    if (!list || !current || list.scrollWidth <= list.clientWidth) return
    const left = current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2
    list.scrollTo({ left, behavior: 'smooth' })
  }, [active])

  return (
    <nav
      aria-label="목차"
      className="sticky top-[57px] z-30 -mx-5 border-b border-border-subtle bg-background/90 px-5 backdrop-blur lg:top-24 lg:mx-0 lg:mt-14 lg:border-0 lg:bg-transparent lg:px-0 lg:backdrop-blur-none"
    >
      <p className="hidden px-3 pb-2 font-mono text-xs tracking-widest text-subtle uppercase lg:block">
        목차
      </p>
      <ol
        ref={listRef}
        className="flex [scrollbar-width:none] gap-1 overflow-x-auto py-2 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:py-0"
      >
        {items.map((item) => {
          const isActive = item.id === active
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`block rounded-lg px-3 py-2 text-sm whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-surface-muted font-bold text-foreground'
                    : 'text-muted hover:text-foreground'
                }`}
              >
                {item.label.replace(' · ', '. ')}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
