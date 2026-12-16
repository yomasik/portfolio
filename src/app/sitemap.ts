import type { MetadataRoute } from 'next'
import { getAllProjects } from '@/shared/lib/content'
import { absoluteUrl } from '@/shared/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getAllProjects()
  const latest = new Date(Math.max(...projects.map((project) => project.updated.getTime())))

  return [
    { url: absoluteUrl('/'), lastModified: latest, changeFrequency: 'monthly', priority: 1 },
    {
      url: absoluteUrl('/career'),
      lastModified: latest,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...projects.map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      lastModified: project.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
  ]
}
