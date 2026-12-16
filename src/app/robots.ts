import type { MetadataRoute } from 'next'
import { absoluteUrl, isProduction } from '@/shared/lib/seo'

/** 상용만 크롤링 허용, 미리보기 배포는 전체 차단 */
export default function robots(): MetadataRoute.Robots {
  if (!isProduction) return { rules: { userAgent: '*', disallow: '/' } }

  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
