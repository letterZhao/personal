import { FadeIn } from './FadeIn'

export type ContactLink = {
  label: string
  href: string
}

type ContactProps = {
  email: string
  links: ContactLink[]
}

/** 联系方式：邮箱与外链 */
export function Contact({ email, links }: ContactProps) {
  return (
    <section id="contact" className="scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <FadeIn>
          <h2 className="mb-6 text-2xl font-semibold text-white sm:text-3xl">
            联系
          </h2>
          <p className="mb-4 text-white/75">
            邮箱：{' '}
            <a
              href={`mailto:${email}`}
              className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text font-medium text-transparent underline-offset-4 hover:underline"
            >
              {email}
            </a>
          </p>
          <ul className="flex flex-wrap gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-white/85 underline-offset-4 transition hover:text-white hover:underline"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
