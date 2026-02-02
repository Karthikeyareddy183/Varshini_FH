import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import SectionHeader from '../components/ui/SectionHeader'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import { GALLERY_CATEGORIES } from '../lib/constants'
import ScrollReveal from '../components/interactive/ScrollReveal'

// Sample gallery images (will be replaced by API data)
const sampleImages = [
  { id: 1, url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800&q=80', alt: 'Farm landscape', category: 'property' },
  { id: 2, url: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800&q=80', alt: 'Farm cottage', category: 'property' },
  { id: 3, url: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80', alt: 'Cozy bedroom', category: 'property' },
  { id: 4, url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80', alt: 'Outdoor event', category: 'experience' },
  { id: 5, url: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80', alt: 'Fresh produce', category: 'experience' },
  { id: 6, url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80', alt: 'Sunrise view', category: 'property' },
  { id: 7, url: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=800&q=80', alt: 'Farm animals', category: 'experience' },
  { id: 8, url: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80', alt: 'Garden path', category: 'property' },
  { id: 9, url: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80', alt: 'Organic vegetables', category: 'experience' },
  { id: 10, url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80', alt: 'Scenic view', category: 'property' },
  { id: 11, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80', alt: 'Family activity', category: 'experience' },
  { id: 12, url: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&q=80', alt: 'Nature walk', category: 'experience' },
]

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    // Simulate API call
    setLoading(true)
    setTimeout(() => {
      setImages(sampleImages)
      setLoading(false)
    }, 500)
  }, [])

  const filteredImages =
    activeCategory === 'all'
      ? images
      : images.filter((img) => img.category === activeCategory)

  const openLightbox = (index) => {
    setCurrentImageIndex(index)
    setLightboxOpen(true)
    document.body.style.overflow = 'hidden'
  }

  const closeLightbox = () => {
    setLightboxOpen(false)
    document.body.style.overflow = 'unset'
  }

  const navigateLightbox = (direction) => {
    setCurrentImageIndex((prev) => {
      if (direction === 'next') {
        return prev === filteredImages.length - 1 ? 0 : prev + 1
      }
      return prev === 0 ? filteredImages.length - 1 : prev - 1
    })
  }

  return (
    <>
      <SEO
        title="Gallery"
        description="Explore our beautiful farm through photos - accommodations, experiences, and the natural beauty of Varshini Farm House."
        keywords="farm photos, gallery, farm stay images, agritourism gallery"
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1920&q=80')",
          }}
        >
          <div className="overlay-dark" />
        </div>
        <div className="relative z-10 container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-secondary-400 text-sm font-medium tracking-wider uppercase">
              Visual Journey
            </span>
            <h1 className="heading-1 text-white mt-2">Our Gallery</h1>
            <p className="text-white/80 mt-4 max-w-2xl mx-auto">
              Take a visual tour of Varshini Farm House and see what awaits you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          {/* Category Filter */}
          <ScrollReveal preset="fadeUp">
            <div className="flex justify-center mb-12">
              <div className="inline-flex bg-neutral-100 rounded-full p-1">
                {GALLERY_CATEGORIES.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => setActiveCategory(category.value)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === category.value
                        ? 'bg-primary-500 text-white'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Images Grid */}
          {loading ? (
            <LoadingSpinner className="py-20" />
          ) : (
            <motion.div
              layout
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              <AnimatePresence>
                {filteredImages.map((image, index) => (
                  <motion.div
                    key={image.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className={`overflow-hidden rounded-xl cursor-pointer group ${
                      index === 0 || index === 5 ? 'md:col-span-2 md:row-span-2' : ''
                    }`}
                    onClick={() => openLightbox(index)}
                  >
                    <div className="relative aspect-square overflow-hidden">
                      <motion.img
                        src={image.url}
                        alt={image.alt}
                        loading="lazy"
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                          View
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 p-2 text-white/80 hover:text-white transition-colors z-10"
              onClick={closeLightbox}
            >
              <X size={32} />
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-4 p-2 text-white/80 hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                navigateLightbox('prev')
              }}
            >
              <ChevronLeft size={40} />
            </button>
            <button
              className="absolute right-4 p-2 text-white/80 hover:text-white transition-colors"
              onClick={(e) => {
                e.stopPropagation()
                navigateLightbox('next')
              }}
            >
              <ChevronRight size={40} />
            </button>

            {/* Image */}
            <motion.img
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              src={filteredImages[currentImageIndex]?.url}
              alt={filteredImages[currentImageIndex]?.alt}
              className="max-w-[90vw] max-h-[85vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Counter */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm">
              {currentImageIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
