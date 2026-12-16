import { Contact } from '@/features/home/components/Contact'
import { Expertise } from '@/features/home/components/Expertise'
import { Hero } from '@/features/home/components/Hero'
import { ProjectCards } from '@/features/home/components/ProjectCards'
import { Summary } from '@/features/home/components/Summary'
import { TechStack } from '@/features/home/components/TechStack'
import { site } from '@/shared/config/site'
import { getAllProjects } from '@/shared/lib/content'
import { publicFileExists } from '@/shared/lib/public-file'

export default async function HomePage() {
  const [projects, hasResume] = await Promise.all([
    getAllProjects(),
    publicFileExists(site.links.resume),
  ])

  return (
    <main className="flex flex-col pb-12">
      <Hero />
      <Summary />
      <Expertise projects={projects} />
      <ProjectCards projects={projects} />
      <TechStack projects={projects} />
      <Contact hasResume={hasResume} />
    </main>
  )
}
