/** 项目展示数据 */
export interface ProjectItem {
  id: string
  name: string
  description: string
  /** 截图：public 路径或外链 */
  image: string
  stack: string[]
  link: string
}

export const projects: ProjectItem[] = [
  {
    id: 'sample',
    name: '示例项目 A',
    description:
      '占位说明：可写项目背景、你的职责与亮点。支持一行或多行简介。',
    image: '/placeholder-project.svg',
    stack: ['React', 'TypeScript', 'Vite'],
    link: 'https://github.com',
  },
  {
    id: 'sample-b',
    name: '示例项目 B',
    description: '第二张卡片用于预览栅格与标签样式，替换为真实项目即可。',
    image: '/placeholder-project.svg',
    stack: ['Tailwind CSS', 'Framer Motion'],
    link: 'https://github.com',
  },
]
