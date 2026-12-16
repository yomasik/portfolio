const config = {
  extends: ['@commitlint/config-conventional'],
  // 한국어 커밋 메시지에서 고유명사(Next.js 등)로 시작해도 허용
  rules: { 'subject-case': [0] },
}

export default config
