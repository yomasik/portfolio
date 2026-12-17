import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { CareerCta } from '@/features/career/components/CareerCta'
import { CareerHeader } from '@/features/career/components/CareerHeader'
import { Cases } from '@/features/career/components/Cases'
import { Companies } from '@/features/career/components/Companies'
import { OtherWork } from '@/features/career/components/OtherWork'
import { Timeline } from '@/features/career/components/Timeline'
import { site } from '@/shared/config/site'
import { getAllProjects } from '@/shared/lib/content'
import { publicFileExists } from '@/shared/lib/public-file'
import { JsonLd } from '@/shared/components/JsonLd'
import { breadcrumb, pageMetadata, personId } from '@/shared/lib/seo'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('career')
  return pageMetadata({
    title: t('title'),
    description: t('description'),
    path: '/about',
    type: 'profile',
  })
}

export default async function AboutPage() {
  const [projects, hasResume, hasCareerPdf] = await Promise.all([
    getAllProjects(),
    publicFileExists(site.links.resume),
    publicFileExists(site.links.careerPdf),
  ])

  return (
    <main className="flex flex-col pb-12">
      <JsonLd
        data={{
          '@graph': [
            {
              '@type': 'ProfilePage',
              name: `About | ${site.name}`,
              mainEntity: { '@id': personId },
            },
            breadcrumb([
              { name: '메인', path: '/' },
              { name: 'About', path: '/about' },
            ]),
          ],
        }}
      />
      <CareerHeader hasResume={hasResume} hasCareerPdf={hasCareerPdf} />
      <Timeline />
      <Companies projects={projects} />
      <Cases />
      <OtherWork />
      <CareerCta hasCareerPdf={hasCareerPdf} />
    </main>
  )
}
