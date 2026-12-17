import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // MDX 원고를 런타임 재생성 때도 읽을 수 있게 배포 번들에 포함
  // 경력 페이지 주소를 /about으로 바꿨으므로 예전 주소(색인 · 공유 링크)는 영구 이동
  async redirects() {
    return [{ source: '/career', destination: '/about', permanent: true }]
  },
  outputFileTracingIncludes: {
    '/projects/[slug]': ['./content/projects/**/*'],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
}

export default withNextIntl(nextConfig)
