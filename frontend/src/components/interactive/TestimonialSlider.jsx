import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star } from 'lucide-react'

export default function TestimonialSlider({ testimonials }) {
  const [current, setCurrent] = useState(0)
  const isPaused = useRef(false)
  const timerRef = useRef(null)

  const total = testimonials.length

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!isPaused.current) {
        setCurrent((prev) => (prev + 1) % total)
      }
    }, 4000)
    return () => clearInterval(timerRef.current)
  }, [total])

  const visibleIndices = [
    current % total,
    (current + 1) % total,
    (current + 2) % total,
  ]

  const groupIndex = Math.floor(current / 3)
  const totalGroups = Math.ceil(total / 3)

  const goTo = (index) => {
    setCurrent(index)
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {
      if (!isPaused.current) {
        setCurrent((prev) => (prev + 1) % total)
      }
    }, 4000)
  }

  return (
    <div
      onMouseEnter={() => { isPaused.current = true }}
      onMouseLeave={() => { isPaused.current = false }}
    >
      {/* Mobile: single card */}
      <div className="overflow-hidden md:hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <TestimonialCard testimonial={testimonials[current]} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Desktop: 3 cards */}
      <div className="overflow-hidden hidden md:block">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="grid md:grid-cols-3 gap-8"
          >
            {visibleIndices.map((idx) => (
              <TestimonialCard key={`${current}-${idx}`} testimonial={testimonials[idx]} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: totalGroups }).map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i * 3)}
            className="group p-1"
            aria-label={`Slide group ${i + 1}`}
          >
            <div
              className={`h-1.5 rounded-full transition-all duration-500 ${
                groupIndex === i
                  ? 'w-6 bg-secondary-400'
                  : 'w-1.5 bg-white/30 group-hover:bg-white/50'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg h-full">
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} className="w-4 h-4 text-secondary-400 fill-current" />
        ))}
      </div>
      <p className="text-gray-600 mb-6 italic text-sm leading-relaxed">
        "{testimonial.text}"
      </p>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
          <span className="text-primary-500 font-semibold text-sm">
            {testimonial.name.charAt(0)}
          </span>
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">{testimonial.name}</p>
          <p className="text-xs text-gray-500">{testimonial.location}</p>
        </div>
      </div>
    </div>
  )
}
