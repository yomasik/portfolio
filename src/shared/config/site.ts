/**
 * 사이트 전역 정보. 이름 · 주소 · 링크는 이 파일에서만 가져온다.
 */
export const site = {
  name: '김민식',
  role: 'Frontend Developer',
  title: '김민식 | Frontend Developer',
  description:
    '운영의 반복을 구조로 바꾸는 프론트엔드 개발자. 신규 서비스 구축부터 공통 템플릿 · 오류 모니터링 · 자동화까지 팀의 개발 방식을 바꿔 왔습니다.',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  locale: 'ko_KR',
  links: {
    email: '', // TODO: 공개할 개인 이메일 (비어 있으면 이메일 버튼을 숨김)
    github: 'https://github.com/yomasik',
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
  github: { utm_source: 'github', utm_medium: 'profile' },
} as const
