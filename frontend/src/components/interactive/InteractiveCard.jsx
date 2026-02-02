import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

export default function InteractiveCard({ children, className = '' }) {
  const ref = useRef(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const springConfig = { damping: 30, stiffness: 80 }
  const smoothX = useSpring(x, springConfig)
  const smoothY = useSpring(y, springConfig)

  const rotateX = useTransform(smoothY, [0, 1], [2, -2])
  const rotateY = useTransform(smoothX, [0, 1], [-2, 2])

  // Shine effect position
  const shineX = useTransform(smoothX, [0, 1], [0, 100])
  const shineY = useTransform(smoothY, [0, 1], [0, 100])

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  // Skip 3D effect on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 800,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.005 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
      {/* Shine overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useTransform(
            [shineX, shineY],
            ([sx, sy]) =>
              `radial-gradient(circle at ${sx}% ${sy}%, rgba(212,168,83,0.08) 0%, transparent 50%)`
          ),
        }}
      />
    </motion.div>
  )
}
