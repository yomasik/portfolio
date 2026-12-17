'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

/**
 * `/#projects`처럼 메인의 섹션을 가리키는 링크를 주소에 #을 남기지 않고 부드럽게 스크롤한다.
 * - 같은 페이지: 그 자리에서 스크롤
 * - 다른 페이지: 메인으로 이동한 뒤 스크롤
 * 목차(`#section`) 같은 페이지 안 링크는 건드리지 않는다.
 */
export function SectionLinkHandler() {
  const router = useRouter()
  const pathname = usePathname()
  const pendingId = useRef<string | null>(null)

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="/#"]')
      if (!link || link.target === '_blank') return

      const url = new URL(link.href)
      const id = decodeURIComponent(url.hash.slice(1))
      if (!id) return

      // Next Link는 이미 막힌 클릭이면 이동하지 않는다 (capture 단계라 Link보다 먼저 실행)
      event.preventDefault()
      if (window.location.pathname === url.pathname) {
        scrollToSection(id)
      } else {
        pendingId.current = id
        router.push(url.pathname)
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [router])

  // 다른 페이지에서 넘어온 경우: 새 화면이 그려진 뒤 섹션으로 스크롤
  useEffect(() => {
    const id = pendingId.current
    if (!id) return
    pendingId.current = null
    let frame = 0
    let tries = 0
    const tick = () => {
      if (document.getElementById(id)) scrollToSection(id)
      else if (tries++ < 60) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}

function scrollToSection(id: string) {
  const section = document.getElementById(id)
  if (!section) return
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // 섹션의 scroll-margin-top(scroll-mt-20)이 고정 헤더 높이만큼 띄워 준다
  section.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
  // 키보드 사용자가 이어서 탭을 누르면 그 섹션부터 이동하도록 포커스를 옮긴다
  if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1')
  section.focus({ preventScroll: true })
}
