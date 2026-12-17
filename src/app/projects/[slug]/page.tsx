import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { MdxContent } from '@/features/project/components/MdxContent'
import { ProjectHeader } from '@/features/project/components/ProjectHeader'
import { ProjectNav } from '@/features/project/components/ProjectNav'
import { ProjectTracker } from '@/features/project/components/ProjectTracker'
import { SummaryCard } from '@/features/project/components/SummaryCard'
import { Toc } from '@/features/project/components/Toc'
import { JsonLd } from '@/shared/components/JsonLd'
import { getAllProjects, getProject, getProjectSlugs } from '@/shared/lib/content'
import { absoluteUrl, breadcrumb, pageMetadata, personId } from '@/shared/lib/seo'

export async function generateStaticParams() {
  const slugs = await getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}

  return pageMetadata({
    title: project.meta.seo.title,
    description: project.meta.seo.description,
    path: `/projects/${slug}`,
    type: 'article',
    modifiedTime: project.meta.updated,
  })
}

export default async function ProjectPage({ params }: PageProps<'/projects/[slug]'>) {
  const { slug } = await params
  const [project, projects] = await Promise.all([getProject(slug), getAllProjects()])
  if (!project) notFound()

  const { meta, toc, code } = project

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pt-14 pb-12 sm:px-8">
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'CreativeWork',
              name: meta.title,
              headline: meta.seo.title,
              description: meta.seo.description,
              url: absoluteUrl(`/projects/${meta.slug}`),
              image: absoluteUrl(`/projects/${meta.slug}/opengraph-image`),
              author: { '@id': personId },
              inLanguage: 'ko-KR',
              temporalCoverage: meta.period,
              dateModified: meta.updated.toISOString().slice(0, 10),
              keywords: [...meta.tags, ...meta.stack].join(', '),
            },
            breadcrumb([
              { name: '메인', path: '/' },
              { name: '프로젝트', path: '/#projects' },
              { name: meta.title, path: `/projects/${meta.slug}` },
            ]),
          ],
        }}
      />
      <ProjectTracker project={meta.slug} sections={toc.map((item) => item.id)} />
      <div className="flex flex-col gap-6">
        <ProjectHeader meta={meta} />
        <SummaryCard meta={meta} />
      </div>
      <div className="mt-6 flex flex-col lg:flex-row lg:items-start lg:gap-12">
        <aside className="contents lg:block lg:w-56 lg:shrink-0 lg:self-stretch">
          <Toc items={toc} />
        </aside>
        <article className="min-w-0 flex-1">
          <MdxContent code={code} meta={meta} />
          <ProjectNav meta={meta} projects={projects} />
        </article>
      </div>
    </main>
  )
}
