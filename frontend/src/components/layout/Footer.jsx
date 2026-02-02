import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react'

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

const services = [
  { name: 'Farm Stays', path: '/services/farm-stays' },
  { name: 'Events & Celebrations', path: '/services/events' },
  { name: 'Farm Tours', path: '/services/farm-tours' },
  { name: 'Organic Produce', path: '/services/organic-produce' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const footerRef = useRef(null)
  const mouseX = useMotionValue(0)
  const smoothMouseX = useSpring(mouseX, { damping: 30, stiffness: 80 })

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })

  // Giant text animates in slowly as you scroll to footer
  const textY = useTransform(scrollYProgress, [0, 0.7, 1], [60, 15, 0])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.3, 1])
  const textScale = useTransform(scrollYProgress, [0, 1], [0.95, 1])

  // Very subtle mouse-reactive shift on the giant text
  const textMoveX = useTransform(smoothMouseX, [-0.5, 0.5], [4, -4])

  const handleMouseMove = (e) => {
    if (!footerRef.current) return
    const rect = footerRef.current.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
  }

  return (
    <footer
      ref={footerRef}
      className="bg-primary-500 text-white relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Main Footer Content */}
      <div className="container-custom section-padding pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <span className="text-primary-500 font-serif font-bold text-lg">V</span>
              </div>
              <span className="font-serif font-bold text-xl">Varshini Farm House</span>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              Experience the perfect blend of rustic charm and modern luxury.
              Escape to nature and create unforgettable memories at our farm.
            </p>
            <div className="flex gap-4">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://facebook.com' },
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={social.label}
                  whileHover={{ scale: 1.05, y: -1 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-secondary-400 transition-all text-sm inline-block hover:translate-x-0.5 transform duration-500"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2">
              {services.map((service) => (
                <li key={service.path}>
                  <Link
                    to={service.path}
                    className="text-white/80 hover:text-secondary-400 transition-all text-sm inline-block hover:translate-x-0.5 transform duration-500"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-secondary-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">
                  123 Farm Road, Green Valley,<br />
                  Karnataka 560001, India
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-secondary-400 flex-shrink-0" />
                <a
                  href="tel:+919876543210"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-secondary-400 flex-shrink-0" />
                <a
                  href="mailto:info@varshinifarmhouse.com"
                  className="text-white/80 hover:text-white transition-colors text-sm"
                >
                  info@varshinifarmhouse.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm">
            &copy; {currentYear} Varshini Farm House. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-white/60 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/60 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Giant "Varshini" Background Text */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden"
        style={{
          y: textY,
          opacity: textOpacity,
          scale: textScale,
          x: textMoveX,
        }}
      >
        <h2
          className="font-serif font-bold text-center whitespace-nowrap leading-none"
          style={{
            fontSize: 'clamp(120px, 18vw, 320px)',
            color: 'transparent',
            WebkitTextStroke: '1.5px rgba(255,255,255,0.08)',
            letterSpacing: '-0.02em',
            transform: 'translateY(30%)',
          }}
        >
          Varshini
        </h2>
      </motion.div>

      {/* Secondary subtle filled text behind the stroke text */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden"
        style={{
          y: textY,
          opacity: useTransform(scrollYProgress, [0, 0.5, 1], [0, 0.02, 0.04]),
          scale: textScale,
        }}
      >
        <h2
          className="font-serif font-bold text-center whitespace-nowrap leading-none text-white"
          style={{
            fontSize: 'clamp(120px, 18vw, 320px)',
            letterSpacing: '-0.02em',
            transform: 'translateY(30%)',
          }}
        >
          Varshini
        </h2>
      </motion.div>
    </footer>
  )
}
