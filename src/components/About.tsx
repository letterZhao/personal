import { skills } from '../data/skills'
import { FadeIn } from './FadeIn'

type AboutProps = {
  /** 关于段落文案 */
  bio: string
}

/** 关于我：介绍 + 技能标签 */
export function About({ bio }: AboutProps) {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-white/10 px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 className="mb-6 text-2xl font-semibold text-white sm:text-3xl">
            关于我
          </h2>
          <p className="mb-8 max-w-3xl text-pretty leading-relaxed text-white/75">
            {bio}
          </p>
          <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-white/50">
            技能
          </h3>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/90"
              >
                {skill}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
