/**
 * 1차는 한국어만. 2차에 'en'을 추가하면서 [locale] 라우팅으로 옮긴다.
 */
export const locales = ['ko'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'ko'
