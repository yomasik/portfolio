'use client'

import { useEffect } from 'react'
import { track } from '@/shared/lib/analytics'

const SCROLL_STEPS = [25, 50, 75, 100] as const

/** 프로젝트 상세: 진입 · 스크롤 단계 · 섹션 노출을 프로젝트마다 한 번씩 보낸다 */
export function ProjectTracker({ project, sections }: { project: string; sections: string[] }) {
  useEffect(() => {
    track('view_project', { project })
  }, [project])

  useEffect(() => {
    const sent = new Set<number>()
    function onScroll() {
      const { scrollHeight } = document.documentElement
      const ratio = (window.scrollY + window.innerHeight) / scrollHeight
      for (const percent of SCROLL_STEPS) {
        // 100%는 바닥 근처(99%)까지 내려오면 도달로 본다
        if (!sent.has(percent) && ratio >= (percent === 100 ? 0.99 : percent / 100)) {
          sent.add(percent)
          track('project_scroll', { project, percent })
        }
      }
      if (sent.size === SCROLL_STEPS.length) window.removeEventListener('scroll', onScroll)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [project])

  useEffect(() => {
    const sent = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (!entry.isIntersecting || sent.has(id)) continue
          sent.add(id)
          observer.unobserve(entry.target)
          track('view_section', { project, section: id })
        }
      },
      // 섹션 윗부분이 화면 아래 25%를 지나 화면 안으로 들어오면 본 것으로 친다
      // (목차의 좁은 기준을 쓰면 짧은 섹션을 빠르게 지나칠 때 놓친다)
      { rootMargin: '0px 0px -25% 0px' },
    )
    sections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [project, sections])

  return null
}
