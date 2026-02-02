import { useRef } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import FloatingParticles from './FloatingParticles'

export default function ParallaxHero({ children }) {
  const heroRef = useRef(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 40, stiffness: 50 }
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)

  // Scroll-based parallax
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 100])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.4, 0.5, 0.7])

  // Mouse-reactive transforms for background - very subtle
  const bgMoveX = useTransform(smoothMouseX, [-0.5, 0.5], [6, -6])
  const bgMoveY = useTransform(smoothMouseY, [-0.5, 0.5], [4, -4])

  // Content moves opposite to background for depth - minimal
  const contentMoveX = useTransform(smoothMouseX, [-0.5, 0.5], [-2, 2])
  const contentMoveY = useTransform(smoothMouseY, [-0.5, 0.5], [-1, 1])

  const handleMouseMove = (e) => {
    if (!heroRef.current) return
    const rect = heroRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background Image - moves with parallax + mouse */}
      <motion.div
        className="absolute inset-[-30px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1920&q=80')",
          y: bgY,
          x: bgMoveX,
          translateY: bgMoveY,
          scale: 1.1,
        }}
      />

      {/* Dynamic overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />

      {/* Animated gradient overlay that shifts with mouse */}
      <motion.div
        className="absolute inset-0"
        style={{
          x: bgMoveX,
          y: bgMoveY,
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(45,90,61,0.15) 0%, transparent 60%)',
        }}
      />

      {/* Floating particles layer */}
      <FloatingParticles count={35} />

      {/* Content - moves with slight mouse offset for depth */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        style={{
          y: contentY,
          x: contentMoveX,
          translateY: contentMoveY,
        }}
      >
        {children}
      </motion.div>

      {/* Decorative floating elements */}
      <FloatingShape
        delay={0}
        size={50}
        color="rgba(212,168,83,0.05)"
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        scrollProgress={scrollYProgress}
        position={{ top: '15%', left: '10%' }}
        parallaxStrength={10}
      />
      <FloatingShape
        delay={1.5}
        size={35}
        color="rgba(255,255,255,0.04)"
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        scrollProgress={scrollYProgress}
        position={{ top: '60%', right: '8%' }}
        parallaxStrength={-8}
      />
      <FloatingShape
        delay={3}
        size={60}
        color="rgba(45,90,61,0.04)"
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        scrollProgress={scrollYProgress}
        position={{ bottom: '20%', left: '20%' }}
        parallaxStrength={12}
      />
      <FloatingShape
        delay={2}
        size={25}
        color="rgba(212,168,83,0.06)"
        mouseX={smoothMouseX}
        mouseY={smoothMouseY}
        scrollProgress={scrollYProgress}
        position={{ top: '30%', right: '25%' }}
        parallaxStrength={-6}
      />
    </section>
  )
}

function FloatingShape({ delay, size, color, mouseX, mouseY, scrollProgress, position, parallaxStrength }) {
  const moveX = useTransform(mouseX, [-0.5, 0.5], [-parallaxStrength, parallaxStrength])
  const moveY = useTransform(mouseY, [-0.5, 0.5], [-parallaxStrength * 0.7, parallaxStrength * 0.7])
  const scrollY = useTransform(scrollProgress, [0, 1], [0, parallaxStrength * 2])

  return (
    <motion.div
      className="absolute pointer-events-none z-[2]"
      style={{
        ...position,
        x: moveX,
        y: scrollY,
        translateY: moveY,
      }}
      animate={{
        y: [0, -10, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration: 20 + delay * 3,
        repeat: Infinity,
        ease: 'linear',
        delay,
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: size,
          height: size,
          background: color,
          backdropFilter: 'blur(1px)',
          border: `1px solid ${color}`,
        }}
      />
    </motion.div>
  )
}
