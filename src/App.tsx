import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'

function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main className="flex-1">
        <Hero
          title="你好，我是开发者"
          intro="个人简介占位：可描述你的技术方向、兴趣与当前关注点。"
        />
        <About bio="关于我的详细说明占位。可写入背景、经历与目标；技能列表维护在 src/data/skills.ts。" />
        <Projects />
        <Contact
          email="hello@example.com"
          links={[
            { label: 'GitHub', href: 'https://github.com' },
            { label: 'Twitter / X', href: 'https://x.com' },
          ]}
        />
      </main>
      <Footer />
    </div>
  )
}

export default App
