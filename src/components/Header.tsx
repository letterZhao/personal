const nav = [
  { href: '#hero', label: '首页' },
  { href: '#about', label: '关于' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系' },
] as const

/** 顶部导航：锚点跳转各区块 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-lg font-semibold text-transparent"
        >
          Portfolio
        </a>
        <nav className="flex flex-wrap items-center justify-end gap-3 text-sm sm:gap-5 sm:text-base">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-white/80 transition hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
