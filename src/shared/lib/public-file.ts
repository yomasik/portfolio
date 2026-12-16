import { access } from 'node:fs/promises'
import path from 'node:path'
import { cacheLife } from 'next/cache'

/** public/ 안에 파일이 있는지 빌드 때 확인 (이력서 PDF처럼 나중에 올릴 파일의 버튼 노출용) */
export async function publicFileExists(publicPath: string) {
  'use cache'
  cacheLife('max')
  try {
    await access(path.join(process.cwd(), 'public', publicPath))
    return true
  } catch {
    return false
  }
}
