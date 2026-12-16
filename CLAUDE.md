@AGENTS.md

# 포트폴리오 사이트 작업 규칙

## 구조

- Feature-based: `src/features/{home,project,career}`, 여러 곳에서 쓰는 것만 `src/shared`
- 이름 · 주소 · 링크 · UTM은 `src/shared/config/site.ts`에서만 가져온다
- 콘텐츠는 `content/**/*.ko.mdx`만 고치고, 원고 문장은 임의로 바꾸지 않는다
- 1차는 한국어만. 다국어 구조는 유지하되 영어 파일은 만들지 않는다

## 회사 정보 보호 (공개 저장소)

- 회사 화면 캡처를 넣지 않는다 — 다시 그린 다이어그램과 다시 쓴 코드만
- 내부 시스템 · 저장소 이름, 제휴사 이름, 사내 URL, 키를 넣지 않는다 (서비스명은 실명 허용)
- `.env*`는 커밋하지 않는다 (`.env.example`만)

## SEO · 분석

- 새 페이지는 `generateMetadata`, JSON-LD, sitemap 항목을 함께 추가한다
- 미리보기 배포(`VERCEL_ENV !== 'production'`)는 `noindex`, GA 미로드
- GA 이벤트는 `track()`으로만 보내고, 이벤트 이름은 스펙 7장 표에 있는 것만 쓴다

## 품질

- 커밋 전: `npm run lint`, `npm run typecheck`, `npm run build`
- 커밋 메시지: Conventional Commits (`feat:`, `fix:`, `chore:` …), commitlint로 검사
