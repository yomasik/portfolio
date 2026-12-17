/**
 * GA4 이벤트는 이 파일의 track()으로만 보낸다.
 * 이벤트 이름 · 파라미터는 스펙 7장 표와 같게 유지한다.
 */
export type AnalyticsEvents = {
  select_project: {
    project: string
    from: 'home_card' | 'related' | 'nav' | 'expertise' | 'career'
  }
  view_project: { project: string }
  project_scroll: { project: string; percent: 25 | 50 | 75 | 100 }
  view_section: { project: string; section: string }
  /** 경력기술서 PDF 다운로드 */
  download_resume: { location: 'career' | 'career_cta' }
  click_contact: { method: 'email'; location: 'hero' | 'contact' | 'footer' }
}

export type AnalyticsEventName = keyof AnalyticsEvents

type Gtag = (command: 'event', name: string, params: Record<string, unknown>) => void

declare global {
  interface Window {
    gtag?: Gtag
  }
}

// GA 스크립트는 hydration 뒤에 붙으므로, 그 전에 생긴 이벤트는 잠시 모아 두었다가 보낸다.
// 상용이 아니면 GA가 끝내 붙지 않으니 일정 시간이 지나면 버린다.
const RETRY_MS = 250
const GIVE_UP_MS = 5000
let queue: { name: string; params: Record<string, unknown> }[] = []
let waitingSince: number | null = null

function flush() {
  if (typeof window.gtag === 'function') {
    queue.forEach(({ name, params }) => window.gtag?.('event', name, params))
    queue = []
    waitingSince = null
    return
  }
  if (waitingSince !== null && Date.now() - waitingSince > GIVE_UP_MS) {
    queue = []
    waitingSince = null
    return
  }
  setTimeout(flush, RETRY_MS)
}

export function track<K extends AnalyticsEventName>(name: K, params: AnalyticsEvents[K]) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params)
    return
  }
  queue.push({ name, params })
  if (waitingSince === null) {
    waitingSince = Date.now()
    setTimeout(flush, RETRY_MS)
  }
}

/**
 * 서버 컴포넌트의 링크에 붙이는 추적 속성. 클릭은 AnalyticsListener가 받아 track()으로 보낸다.
 * 예: <Link {...trackClick('select_project', { project, from: 'home_card' })}>
 */
export function trackClick<K extends AnalyticsEventName>(name: K, params: AnalyticsEvents[K]) {
  return { 'data-track': name, 'data-track-params': JSON.stringify(params) }
}
