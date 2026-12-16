# Portfolio

프론트엔드 개발자 포트폴리오 사이트입니다.

## 스택

- Next.js 16 (App Router, 전체 정적 생성) · React 19 · TypeScript
- Tailwind CSS 4
- MDX 콘텐츠 · Shiki 코드 하이라이트 (예정)
- next-intl (1차 한국어) · next-themes (다크 모드) (예정)
- GA4 · Vercel

## 구조

```
content/             MDX 콘텐츠 (프로젝트, 경력)
src/app/             라우트, 메타데이터, sitemap · robots
src/features/        home · project · career 화면 단위
src/shared/          공통 컴포넌트 · lib · config(site.ts)
```

## 시작하기

```bash
cp .env.example .env.local
npm install
npm run dev
```

## 스크립트

| 명령                | 설명      |
| ------------------- | --------- |
| `npm run dev`       | 개발 서버 |
| `npm run build`     | 정적 빌드 |
| `npm run lint`      | ESLint    |
| `npm run typecheck` | 타입 검사 |
| `npm run format`    | Prettier  |

커밋 메시지는 Conventional Commits 규칙을 따르며 Husky · commitlint로 검사합니다.

## Lighthouse

배포 후 측정 결과를 기록합니다.
