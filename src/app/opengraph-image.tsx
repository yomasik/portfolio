import { site } from '@/shared/config/site'
import { ogContentType, ogSize, renderOgImage } from '@/shared/lib/og'

export const alt = site.title
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOgImage({
    eyebrow: 'PORTFOLIO',
    title: '운영의 반복을 구조로 바꾸는 프론트엔드 개발자',
    highlight: '신규 서비스 구축 · 공통 템플릿 · 오류 모니터링 · 자동화',
  })
}
