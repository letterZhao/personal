import { FadeIn } from './FadeIn'

export type HeroProps = {
  /** 大标题 */
  title: string
  /** 简介段落 */
  intro: string
  /** 头像地址；不传则显示渐变占位 */
  avatarSrc?: string
  /** 头像替代文本，有图片时建议填写 */
  avatarAlt?: string
}

/**
 * 首页首屏：大标题、简介与头像。
 * 深色背景 + 紫粉渐变强调，与 AGENTS.md 约定一致。
 */
export function Hero({ title, intro, avatarSrc, avatarAlt = '头像' }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative scroll-mt-24 overflow-hidden border-b border-white/10 bg-[#0a0a0a] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* 背景：深色底上的柔和高光，不抢正文 */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(139,92,246,0.22),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-fuchsia-600/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl"
        aria-hidden
      />

      <FadeIn className="relative mx-auto flex max-w-5xl flex-col items-center gap-10 text-center sm:flex-row sm:items-center sm:gap-12 sm:text-left">
        {/* 头像：渐变描边圆 + 内阴影 */}
        <div className="relative shrink-0">
          <div
            className="absolute -inset-1 rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-500 to-violet-600 opacity-80 blur-sm"
            aria-hidden
          />
          <div className="relative rounded-full bg-gradient-to-br from-violet-500/90 via-fuchsia-500/85 to-violet-700/90 p-[3px] shadow-[0_0_40px_-8px_rgba(167,139,250,0.65)]">
            <div className="overflow-hidden rounded-full bg-[#0a0a0a] p-[3px]">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={avatarAlt}
                  width={160}
                  height={160}
                  loading="eager"
                  decoding="async"
                  className="aspect-square h-36 w-36 rounded-full object-cover sm:h-40 sm:w-40"
                />
              ) : (
                <div
                  className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-violet-600/50 via-fuchsia-600/45 to-violet-800/55 sm:h-40 sm:w-40"
                  aria-hidden
                >
                  <span className="bg-gradient-to-r from-white to-violet-100 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
                    Me
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="min-w-0 flex-1 space-y-5">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-300/80">
            Hello
          </p>
          <h1 className="text-pretty bg-gradient-to-r from-violet-200 via-fuchsia-200 to-violet-300 bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-relaxed text-white/72 sm:mx-0 sm:text-lg">
            {intro}
          </p>
          {/* 底部细渐变线，强化区块层次 */}
          <div
            className="mx-auto h-px max-w-xs bg-gradient-to-r from-transparent via-fuchsia-400/50 to-transparent sm:mx-0"
            aria-hidden
          />
        </div>
      </FadeIn>
    </section>
  )
}
