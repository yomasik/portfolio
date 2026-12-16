import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { cacheLife } from 'next/cache'
import { ImageResponse } from 'next/og'
import { site } from '@/shared/config/site'

export const ogSize = { width: 1200, height: 630 }
export const ogContentType = 'image/png'

const fontDir = path.join(process.cwd(), 'node_modules/pretendard/dist/public/static/alternative')

async function loadFonts() {
  'use cache'
  cacheLife('max')
  const files = ['Pretendard-Bold.ttf', 'Pretendard-Regular.ttf']
  return Promise.all(
    files.map(async (file) => new Uint8Array(await readFile(path.join(fontDir, file))).buffer),
  )
}

/** 공유 미리보기 이미지 (빌드 때 생성). 한글이 깨지지 않게 Pretendard를 넣는다 */
export async function renderOgImage({
  eyebrow,
  title,
  highlight,
}: {
  eyebrow: string
  title: string
  highlight?: string
}) {
  const [bold, regular] = await loadFonts()

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '72px 80px',
        background: '#fafafa',
        color: '#18181b',
        fontFamily: 'Pretendard',
        borderTop: '12px solid #2563eb',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div style={{ fontSize: 28, color: '#2563eb', letterSpacing: 4, fontWeight: 700 }}>
          {eyebrow}
        </div>
        <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.25, wordBreak: 'keep-all' }}>
          {title}
        </div>
        {highlight && (
          <div style={{ fontSize: 34, color: '#3f3f46', lineHeight: 1.4 }}>{`→ ${highlight}`}</div>
        )}
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderTop: '2px solid #e4e4e7',
          paddingTop: 28,
          fontSize: 28,
        }}
      >
        <div style={{ fontWeight: 700 }}>{site.name}</div>
        <div style={{ color: '#52525b' }}>{site.role}</div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: 'Pretendard', data: bold, weight: 700, style: 'normal' },
        { name: 'Pretendard', data: regular, weight: 400, style: 'normal' },
      ],
    },
  )
}
