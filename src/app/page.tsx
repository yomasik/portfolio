import { site } from '@/shared/config/site'

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 px-8 py-24">
      <p className="font-mono text-xs tracking-widest text-blue-600 uppercase">{site.role}</p>
      <h1 className="text-4xl leading-tight font-bold sm:text-5xl">
        운영의 반복을 구조로 바꾸는
        <br />
        프론트엔드 개발자
      </h1>
      <p className="max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
        포트폴리오 사이트를 준비하고 있습니다.
      </p>
    </main>
  )
}
