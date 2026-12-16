import type { Metadata } from 'next'
import { site } from '@/shared/config/site'

/** 상용 배포에서만 검색 색인을 허용한다 (미리보기 · 로컬은 noindex) */
export const isProduction = process.env.VERCEL_ENV === 'production'

export const absoluteUrl = (path = '/') => `${site.url}${path === '/' ? '' : path}`

type PageMetaInput = {
  /** 탭 제목. 메인은 생략하면 기본값 */
  title?: string
  /** template(`%s | 이름`)을 쓰지 않을 때 */
  absoluteTitle?: string
  description: string
  path: string
  type?: 'website' | 'article' | 'profile'
  modifiedTime?: Date
}

/**
 * 페이지 메타를 한 곳에서 만든다: canonical · Open Graph · Twitter.
 * OG 이미지는 각 경로의 opengraph-image.tsx가 자동으로 붙인다.
 * 2차(영문)에서는 여기서 alternates.languages를 언어 목록으로 만든다.
 */
export function pageMetadata({
  title,
  absoluteTitle,
  description,
  path,
  type = 'website',
  modifiedTime,
}: PageMetaInput): Metadata {
  const ogTitle = absoluteTitle ?? (title ? `${title} | ${site.name}` : site.title)

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: site.title,
      locale: site.locale,
      type,
      ...(type === 'article' && modifiedTime
        ? { modifiedTime: modifiedTime.toISOString(), authors: [site.name] }
        : {}),
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description },
  }
}

/** <script type="application/ld+json"> 용 문자열. `<`를 이스케이프해 스크립트 탈출을 막는다 */
export const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

export const personId = `${site.url}/#person`
export const websiteId = `${site.url}/#website`

export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
