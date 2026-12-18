/**
 * 사이트 전역 정보. 이름 · 주소 · 링크는 이 파일에서만 가져온다.
 */
export const site = {
  name: '김민식',
  role: 'Frontend Developer',
  /** 헤더 로고 */
  logo: { src: '/images/main_logo.png', alt: 'SEEKSIK', width: 168, height: 28 },
  title: '김민식 | Frontend Developer',
  description:
    '운영의 반복을 구조로 바꾸는 프론트엔드 개발자. 신규 서비스 구축부터 공통 템플릿 · 오류 모니터링 · 자동화까지 팀의 개발 방식을 바꿔 왔습니다.',
  // 상용은 NEXT_PUBLIC_SITE_URL, 미리보기는 Vercel이 넣어 주는 배포 주소, 로컬은 localhost
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ).replace(/\/$/, ''),
  locale: 'ko_KR',
  /** GA4 측정 ID. 상용 배포에서만 로드한다 */
  gaId: process.env.NEXT_PUBLIC_GA_ID,
  /** 구조화 데이터(Person.knowsAbout)에 넣을 주요 기술 */
  knowsAbout: [
    'React',
    'TypeScript',
    'Next.js',
    'Vite',
    'TanStack Query',
    'Technical SEO',
    'Sentry',
    'GitHub Actions',
    'Web Accessibility',
    'Responsive Web Design',
  ],
  links: {
    email: 'kms6182@naver.com',
    // public/ 에 파일이 있을 때만 버튼을 보여 준다
    resume: '/resume.pdf',
    careerPdf: '/career.pdf',
  },
} as const

/** 유입 경로 UTM 규칙 (스펙 7장) */
export const utm = {
  wanted: { utm_source: 'wanted', utm_medium: 'job_platform', utm_campaign: 'apply_2027' },
  saramin: { utm_source: 'saramin', utm_medium: 'job_platform', utm_campaign: 'apply_2027' },
  linkedin: { utm_source: 'linkedin', utm_medium: 'social', utm_campaign: 'profile' },
  resume: { utm_source: 'resume', utm_medium: 'pdf', utm_campaign: 'apply_2027' },
} as const
