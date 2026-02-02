import { useEffect, useRef, useCallback } from 'react'

const PARTICLE_COLORS = [
  'rgba(212, 168, 83, 0.6)',  // gold
  'rgba(212, 168, 83, 0.3)',  // gold faint
  'rgba(45, 90, 61, 0.4)',    // green
  'rgba(45, 90, 61, 0.2)',    // green faint
  'rgba(255, 255, 255, 0.3)', // white
]

class Particle {
  constructor(canvas) {
    this.canvas = canvas
    this.reset()
  }

  reset() {
    this.x = Math.random() * this.canvas.width
    this.y = Math.random() * this.canvas.height
    this.size = Math.random() * 3 + 1
    this.speedX = (Math.random() - 0.5) * 0.4
    this.speedY = (Math.random() - 0.5) * 0.3 - 0.1 // slight upward drift
    this.color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)]
    this.opacity = Math.random() * 0.5 + 0.2
    this.pulseSpeed = Math.random() * 0.02 + 0.005
    this.pulsePhase = Math.random() * Math.PI * 2
    this.life = 0
    this.maxLife = Math.random() * 500 + 300
  }

  update(mouseX, mouseY, hasMouseMoved) {
    this.life++
    this.pulsePhase += this.pulseSpeed

    // Gentle floating movement
    this.x += this.speedX + Math.sin(this.life * 0.01) * 0.2
    this.y += this.speedY + Math.cos(this.life * 0.008) * 0.15

    // Mouse interaction - gentle repulsion
    if (hasMouseMoved) {
      const dx = this.x - mouseX
      const dy = this.y - mouseY
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < 150) {
        const force = (150 - dist) / 150 * 0.8
        this.x += (dx / dist) * force
        this.y += (dy / dist) * force
      }
    }

    // Wrap around edges
    if (this.x < -10) this.x = this.canvas.width + 10
    if (this.x > this.canvas.width + 10) this.x = -10
    if (this.y < -10) this.y = this.canvas.height + 10
    if (this.y > this.canvas.height + 10) this.y = -10

    // Fade in/out lifecycle
    if (this.life > this.maxLife) this.reset()
  }

  draw(ctx) {
    const pulse = Math.sin(this.pulsePhase) * 0.3 + 0.7
    const lifecycleFade =
      this.life < 30
        ? this.life / 30
        : this.life > this.maxLife - 30
        ? (this.maxLife - this.life) / 30
        : 1

    const alpha = this.opacity * pulse * lifecycleFade
    if (alpha <= 0) return

    ctx.save()
    ctx.globalAlpha = alpha
    ctx.fillStyle = this.color
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size * pulse, 0, Math.PI * 2)
    ctx.fill()

    // Glow effect for larger particles
    if (this.size > 2) {
      ctx.globalAlpha = alpha * 0.3
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size * pulse * 3, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
  }
}

export default function FloatingParticles({ count = 40, className = '' }) {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const mouseRef = useRef({ x: 0, y: 0, hasMoved: false })
  const animFrameRef = useRef(null)

  const animate = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    const { x, y, hasMoved } = mouseRef.current
    for (const p of particlesRef.current) {
      p.update(x, y, hasMoved)
      p.draw(ctx)
    }

    // Draw faint connection lines between nearby particles
    for (let i = 0; i < particlesRef.current.length; i++) {
      for (let j = i + 1; j < particlesRef.current.length; j++) {
        const a = particlesRef.current[i]
        const b = particlesRef.current[j]
        const dx = a.x - b.x
        const dy = a.y - b.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) {
          ctx.save()
          ctx.globalAlpha = (1 - dist / 100) * 0.06
          ctx.strokeStyle = 'rgba(212, 168, 83, 0.5)'
          ctx.lineWidth = 0.5
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
          ctx.restore()
        }
      }
    }

    animFrameRef.current = requestAnimationFrame(animate)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const handleResize = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
    }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        hasMoved: true,
      }
    }

    handleResize()

    // Create particles
    particlesRef.current = Array.from({ length: count }, () => new Particle(canvas))

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove)

    animFrameRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [count, animate])

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    />
  )
}
