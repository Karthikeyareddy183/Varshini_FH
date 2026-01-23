import clsx from 'clsx'
import { motion } from 'framer-motion'

export default function SectionHeader({
  subtitle,
  title,
  description,
  align = 'center',
  light = false,
  className,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={clsx(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left',
        className
      )}
    >
      {subtitle && (
        <span
          className={clsx(
            'inline-block text-sm font-medium tracking-wider uppercase mb-3',
            light ? 'text-secondary-400' : 'text-secondary-400'
          )}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={clsx(
          'heading-2 mb-4',
          light ? 'text-white' : 'text-gray-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={clsx(
            'text-body max-w-2xl',
            align === 'center' && 'mx-auto',
            light ? 'text-white/80' : 'text-gray-600'
          )}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
