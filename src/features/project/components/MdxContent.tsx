import { run } from '@mdx-js/mdx'
import * as runtime from 'react/jsx-runtime'
import type { ProjectMeta } from '@/shared/lib/content'
import { mdxComponents, Stats } from './mdx'

export async function MdxContent({ code, meta }: { code: string; meta: ProjectMeta }) {
  const { default: Content } = await run(code, { ...runtime, baseUrl: import.meta.url })

  return (
    <Content
      components={{
        ...mdxComponents,
        // 결과 숫자는 머리말 stats 한 곳에서 관리
        ResultStats: () => <Stats items={meta.stats} />,
      }}
    />
  )
}
