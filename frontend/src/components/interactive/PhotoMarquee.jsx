import { motion } from 'framer-motion'

const farmPhotos = [
  'photo-1500076656116-558758c991c1',
  'photo-1516253593875-bd7ba052fbc5',
  'photo-1510798831971-661eb04b3739',
  'photo-1464366400600-7168b8af9bc3',
  'photo-1488459716781-31db52582fe9',
  'photo-1500382017468-9049fed747ef',
  'photo-1542601906990-b4d3fb778b09',
  'photo-1495107334309-fcf20504a5ab',
]

function MarqueeRow({ photos, direction = 'left', speed = 40 }) {
  const doubled = [...photos, ...photos]

  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex gap-4"
        animate={{
          x: direction === 'left'
            ? [0, -(photos.length * (280 + 16))]
            : [-(photos.length * (280 + 16)), 0],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: 'linear',
            repeatType: 'loop',
          },
        }}
      >
        {doubled.map((photo, i) => (
          <div
            key={`${photo}-${i}`}
            className="flex-shrink-0 w-[280px] h-[180px] md:w-[360px] md:h-[240px] rounded-xl overflow-hidden"
          >
            <img
              src={`https://images.unsplash.com/${photo}?w=400&q=80`}
              alt="Farm experience"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>
    </div>
  )
}

export default function PhotoMarquee() {
  const row1 = farmPhotos.slice(0, 4)
  const row2 = farmPhotos.slice(4, 8)

  return (
    <div className="space-y-4 py-4">
      <MarqueeRow photos={row1} direction="left" speed={35} />
      <MarqueeRow photos={row2} direction="right" speed={40} />
    </div>
  )
}
