import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function BoldStatement({
  text = 'Where nature meets celebration.',
  subtitle,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0.1, 0.3], [40, 0])
  const scale = useTransform(scrollYProgress, [0.1, 0.3], [0.97, 1])

  return (
    <section
      ref={ref}
      className="py-24 md:py-36 px-6 bg-neutral-900 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto text-center">
        <motion.h2
          style={{ opacity, y, scale }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight"
        >
          {text}
        </motion.h2>
        {subtitle && (
          <motion.p
            style={{ opacity, y }}
            className="mt-6 text-lg md:text-xl text-white/60 max-w-2xl mx-auto"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
