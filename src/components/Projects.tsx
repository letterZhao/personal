import type { ProjectItem } from '../data/projects'
import { projects as defaultProjects } from '../data/projects'
import { FadeIn } from './FadeIn'

export type ProjectsProps = {
  /** 项目列表，默认使用 data/projects.ts */
  items?: ProjectItem[]
}

/**
 * 项目展示：栅格卡片列表。
 * 每张卡片包含：截图、标题、描述、技术栈标签，标题与截图可点击跳转外链。
 */
export function Projects({ items = defaultProjects }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-white/10 bg-[#0a0a0a] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <div className="mb-10 sm:mb-12">
            <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              项目展示
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-white/55 sm:text-base">
              精选作品与实验，点击卡片可跳转详情或仓库。
            </p>
            <div
              className="mt-4 h-px max-w-24 bg-gradient-to-r from-violet-400/80 to-fuchsia-500/60"
              aria-hidden
            />
          </div>

          <ul className="grid gap-8 sm:grid-cols-2">
            {items.map((p) => (
              <li key={p.id}>
                <article className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-lg shadow-black/30 transition duration-300 hover:border-violet-500/35 hover:shadow-violet-500/10">
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="relative block overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0a]"
                  >
                    <div className="relative aspect-[16/9] w-full bg-gradient-to-br from-violet-950/40 to-fuchsia-950/30">
                      <img
                        src={p.image}
                        alt={`${p.name} 截图`}
                        width={800}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
                        aria-hidden
                      />
                    </div>
                  </a>

                  <div className="space-y-3 p-5 sm:p-6">
                    <h3 className="text-lg font-semibold leading-snug sm:text-xl">
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white underline-offset-4 transition hover:text-violet-200 hover:underline"
                      >
                        {p.name}
                      </a>
                    </h3>
                    <p className="text-pretty text-sm leading-relaxed text-white/70 sm:text-[15px]">
                      {p.description}
                    </p>
                    <div>
                      <p className="mb-2 text-xs font-medium uppercase tracking-wider text-white/40">
                        技术栈
                      </p>
                      <ul className="flex flex-wrap gap-2" aria-label={`${p.name} 技术栈`}>
                        {p.stack.map((tag) => (
                          <li key={tag}>
                            <span className="inline-flex rounded border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-100/95">
                              {tag}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
