import { site } from '@/shared/config/site'
import { ogContentType, ogSize, renderOgImage } from '@/shared/lib/og'

export const alt = `About | ${site.name}`
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
  return renderOgImage({
    eyebrow: 'ABOUT',
    title: '웹퍼블리셔 약 3년, 프론트엔드 개발자 약 3년',
    highlight: '공공 · 금융 프로젝트 20건 · 통신사 부가서비스 · 자사 서비스 7종+',
  })
}
