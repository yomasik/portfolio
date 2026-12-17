import Link from 'next/link'
import { trackClick } from '@/shared/lib/analytics'
import type { ProjectMeta } from '@/shared/lib/content'

type Props = { meta: ProjectMeta; projects: ProjectMeta[] }

/** 상세 하단: 이전 · 다음 프로젝트로 가는 텍스트 링크 */
export function ProjectNav({ meta, projects }: Props) {
  const index = projects.findIndex((project) => project.slug === meta.slug)
  const prev = index > 0 ? projects[index - 1] : undefined
  const next = projects[index + 1]

  if (!prev && !next) return null

  return (
    <nav
      aria-label="이전 · 다음 프로젝트"
      className="mt-14 flex flex-wrap justify-between gap-x-8 gap-y-6 border-t border-border-subtle pt-8"
    >
      {prev ? <ProjectLink project={prev} direction="prev" /> : <span aria-hidden="true" />}
      {next && <ProjectLink project={next} direction="next" />}
    </nav>
  )
}

function ProjectLink({ project, direction }: { project: ProjectMeta; direction: 'prev' | 'next' }) {
  const isNext = direction === 'next'

  return (
    <Link
      href={`/projects/${project.slug}`}
      rel={direction}
      className={`group flex flex-col gap-1 ${isNext ? 'ml-auto items-end text-right' : ''}`}
      {...trackClick('select_project', { project: project.slug, from: 'nav' })}
    >
      <span className="text-[13px] text-muted">
        {isNext ? '다음 프로젝트 →' : '← 이전 프로젝트'}
      </span>
      <strong className="text-[17px] underline-offset-4 group-hover:underline">
        {String(project.order).padStart(2, '0')} {project.title}
      </strong>
    </Link>
  )
}
