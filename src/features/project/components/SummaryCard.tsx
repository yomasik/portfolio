import type { ProjectMeta } from '@/shared/lib/content'

export function SummaryCard({ meta }: { meta: ProjectMeta }) {
  return (
    <section aria-label="프로젝트 요약" className="rounded-xl border border-border bg-surface">
      <dl className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {meta.summary.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1.5 border-b border-border-subtle px-7 py-6"
          >
            <dt className="text-[13px] text-muted">{item.label}</dt>
            <dd className="m-0 flex flex-col gap-1.5">
              <strong className="text-[17px]">{item.value}</strong>
              {item.sub && <span className="text-[13px] text-muted">{item.sub}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-col gap-2.5 px-7 py-6">
        <h2 className="text-[13px] font-normal text-muted">핵심 성과</h2>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-3">
          {meta.wins.map((win) => (
            <li key={win} className="rounded-lg bg-surface-muted p-4 text-[15px] font-medium">
              {win}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
