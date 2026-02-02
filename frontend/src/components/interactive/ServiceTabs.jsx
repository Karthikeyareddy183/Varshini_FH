import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const CYCLE_DURATION = 5000

const serviceImages = [
  'photo-1510798831971-661eb04b3739',
  'photo-1464366400600-7168b8af9bc3',
  'photo-1500076656116-558758c991c1',
  'photo-1488459716781-31db52582fe9',
]

export default function ServiceTabs({ services }) {
  const [active, setActive] = useState(0)
  const [progress, setProgress] = useState(0)
  const timerRef = useRef(null)
  const startRef = useRef(Date.now())
  const isPaused = useRef(false)

  useEffect(() => {
    const tick = () => {
      if (!isPaused.current) {
        const elapsed = Date.now() - startRef.current
        const pct = Math.min(elapsed / CYCLE_DURATION, 1)
        setProgress(pct)

        if (pct >= 1) {
          setActive((prev) => (prev + 1) % services.length)
          startRef.current = Date.now()
          setProgress(0)
        }
      }
      timerRef.current = requestAnimationFrame(tick)
    }

    timerRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(timerRef.current)
  }, [services.length])

  const selectTab = (index) => {
    setActive(index)
    setProgress(0)
    startRef.current = Date.now()
  }

  return (
    <div
      onMouseEnter={() => { isPaused.current = true }}
      onMouseLeave={() => { isPaused.current = false; startRef.current = Date.now() }}
    >
      {/* Tab buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {services.map((service, i) => (
          <button
            key={service.slug}
            onClick={() => selectTab(i)}
            className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-colors duration-500 ${
              active === i
                ? 'bg-primary-500 text-white'
                : 'bg-neutral-100 text-gray-600 hover:bg-neutral-200'
            }`}
          >
            {service.title}
            {/* Progress bar under active tab */}
            {active === i && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-white/40"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Content area */}
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Image */}
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-100">
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={`https://images.unsplash.com/${serviceImages[active]}?w=800&q=80`}
              alt={services[active].title}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            />
          </AnimatePresence>
        </div>

        {/* Text */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h3 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-4">
              {services[active].title}
            </h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              {services[active].description}
            </p>
            <ul className="space-y-2 mb-8">
              {services[active].features.slice(0, 3).map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="w-1.5 h-1.5 bg-secondary-400 rounded-full mt-1.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              to={`/services/${services[active].slug}`}
              className="inline-flex items-center gap-2 text-primary-500 font-medium text-sm hover:gap-3 transition-all duration-500"
            >
              Learn more <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
