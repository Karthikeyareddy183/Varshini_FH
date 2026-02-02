import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false)
  const [isPointer, setIsPointer] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)

  const springConfig = { damping: 35, stiffness: 80, mass: 0.8 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handleMouseMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      if (!isVisible) setIsVisible(true)
    }

    const handleMouseLeave = () => setIsVisible(false)
    const handleMouseEnter = () => setIsVisible(true)

    const handlePointerCheck = () => {
      const hovered = document.querySelectorAll(':hover')
      const isOverInteractive = Array.from(hovered).some((el) => {
        const tag = el.tagName.toLowerCase()
        const style = window.getComputedStyle(el)
        return (
          tag === 'a' ||
          tag === 'button' ||
          el.getAttribute('role') === 'button' ||
          style.cursor === 'pointer'
        )
      })
      setIsPointer(isOverInteractive)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handlePointerCheck)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handlePointerCheck)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [cursorX, cursorY, isVisible])

  // Don't render on touch/mobile
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  return (
    <>
      {/* Outer glow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x,
          y,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 0.08 : 0,
          scale: isPointer ? 1.2 : 1,
        }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div
          className="rounded-full"
          style={{
            width: 250,
            height: 250,
            background:
              'radial-gradient(circle, rgba(212,168,83,0.25) 0%, rgba(45,90,61,0.1) 40%, transparent 70%)',
          }}
        />
      </motion.div>

      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible ? 0.7 : 0,
          scale: isPointer ? 0.6 : 1,
        }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      >
        <div
          className="rounded-full"
          style={{
            width: 6,
            height: 6,
            background: '#D4A853',
            boxShadow: '0 0 6px rgba(212,168,83,0.3)',
          }}
        />
      </motion.div>
    </>
  )
}
