import { getProject, getProjectSlugs } from '@/shared/lib/content'
import { ogContentType, ogSize, renderOgImage } from '@/shared/lib/og'

export const size = ogSize
export const contentType = ogContentType

/** 프로젝트마다 빌드 때 미리 만든다 */
export async function generateStaticParams() {
  const slugs = await getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export const alt = '프로젝트 소개 이미지'

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return renderOgImage({ eyebrow: 'PROJECT', title: '프로젝트' })

  const { meta } = project
  return renderOgImage({
    eyebrow: `PROJECT ${String(meta.order).padStart(2, '0')} · ${meta.badge}`,
    title: meta.title,
    highlight: meta.card.highlight,
  })
}
