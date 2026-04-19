import { motion, type HTMLMotionProps } from 'framer-motion'

type FadeInProps = HTMLMotionProps<'div'>

/** 进入视口时的轻量淡入动画，用于滚动体验 */
export function FadeIn({ children, className, ...rest }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-64px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
