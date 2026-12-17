'use client'

import { useEffect } from 'react'
import { track, type AnalyticsEventName, type AnalyticsEvents } from '@/shared/lib/analytics'

/** trackClick()으로 data-track 속성을 붙인 요소의 클릭을 한곳에서 받아 GA로 보낸다 */
export function AnalyticsListener() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = (event.target as Element | null)?.closest<HTMLElement>('[data-track]')
      if (!target) return
      const name = target.dataset.track as AnalyticsEventName
      try {
        const params = JSON.parse(
          target.dataset.trackParams ?? '{}',
        ) as AnalyticsEvents[typeof name]
        track(name, params)
      } catch {
        // 잘못된 속성은 무시한다
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
