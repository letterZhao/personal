/** 页脚 */
export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-white/45 sm:px-6">
      © {year} Portfolio. All rights reserved.
    </footer>
  )
}
