import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'
import { compile } from '@mdx-js/mdx'
import rehypeShiki from '@shikijs/rehype'
import matter from 'gray-matter'
import { cacheLife } from 'next/cache'
import remarkGfm from 'remark-gfm'
import { z } from 'zod'
import { defaultLocale, type Locale } from '@/i18n/config'

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects')

const projectMetaSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  order: z.number().int().positive(),
  title: z.string(),
  lead: z.string(),
  badge: z.string(),
  tags: z.array(z.string()),
  period: z.string(),
  /** 메인 카드용 짧은 설명과 대표 성과 */
  card: z.object({ lead: z.string(), highlight: z.string() }),
  /** 카드 썸네일로 쓸 다이어그램 이름 (public/images/diagrams) */
  thumbnail: z.string(),
  summary: z.array(z.object({ label: z.string(), value: z.string(), sub: z.string().optional() })),
  wins: z.array(z.string()),
  stats: z.array(z.object({ value: z.string(), label: z.string() })),
  stack: z.array(z.string()),
  related: z.array(z.object({ slug: z.string(), reason: z.string() })).default([]),
  seo: z.object({ title: z.string(), description: z.string() }),
  updated: z.coerce.date(),
})

export type ProjectMeta = z.infer<typeof projectMetaSchema>
export type TocItem = { id: string; label: string }

function projectFile(slug: string, locale: Locale) {
  return path.join(PROJECTS_DIR, `${slug}.${locale}.mdx`)
}

async function readProjectFile(slug: string, locale: Locale) {
  const raw = await readFile(projectFile(slug, locale), 'utf8')
  const { data, content } = matter(raw)
  const parsed = projectMetaSchema.safeParse(data)
  if (!parsed.success) {
    throw new Error(
      `content/projects/${slug}.${locale}.mdx 머리말 오류\n${z.prettifyError(parsed.error)}`,
    )
  }
  if (parsed.data.slug !== slug) {
    throw new Error(`${slug}.${locale}.mdx: 파일 이름과 slug(${parsed.data.slug})가 다릅니다`)
  }
  return { meta: parsed.data, content }
}

/** 본문의 <Section id="…" label="…">에서 목차를 뽑는다 */
function extractToc(content: string): TocItem[] {
  const toc: TocItem[] = []
  for (const match of content.matchAll(/<Section\b[^>]*>/g)) {
    const id = /\bid="([^"]+)"/.exec(match[0])?.[1]
    const label = /\blabel="([^"]+)"/.exec(match[0])?.[1]
    if (id && label) toc.push({ id, label })
  }
  return toc
}

export async function getProjectSlugs(locale: Locale = defaultLocale): Promise<string[]> {
  'use cache'
  cacheLife('max')
  const suffix = `.${locale}.mdx`
  const files = await readdir(PROJECTS_DIR)
  return files.filter((file) => file.endsWith(suffix)).map((file) => file.slice(0, -suffix.length))
}

export async function getAllProjects(locale: Locale = defaultLocale): Promise<ProjectMeta[]> {
  'use cache'
  cacheLife('max')
  const slugs = await getProjectSlugs(locale)
  const projects = await Promise.all(
    slugs.map(async (slug) => (await readProjectFile(slug, locale)).meta),
  )
  return projects.sort((a, b) => a.order - b.order)
}

/** 머리말과, 브라우저 JS 없이 렌더링할 수 있게 컴파일한 MDX 코드를 돌려준다 */
export async function getProject(slug: string, locale: Locale = defaultLocale) {
  'use cache'
  cacheLife('max')
  const slugs = await getProjectSlugs(locale)
  if (!slugs.includes(slug)) return null

  const { meta, content } = await readProjectFile(slug, locale)
  const compiled = await compile(content, {
    outputFormat: 'function-body',
    remarkPlugins: [remarkGfm],
    rehypePlugins: [[rehypeShiki, { theme: 'github-dark-default' }]],
  })

  return { meta, toc: extractToc(content), code: String(compiled) }
}
