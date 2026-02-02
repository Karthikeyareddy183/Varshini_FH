import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/ui/SEO'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import { DEFAULT_SERVICES } from '../lib/constants'
import ScrollReveal from '../components/interactive/ScrollReveal'
import MagneticButton from '../components/interactive/MagneticButton'
import FloatingParticles from '../components/interactive/FloatingParticles'

const serviceImages = [
  'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80',
  'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800&q=80',
  'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800&q=80',
]

export default function Services() {
  return (
    <>
      <SEO
        title="Our Services"
        description="Explore our range of services - farm stays, events, tours, and organic produce at Varshini Farm House."
        keywords="farm stay, events venue, farm tours, organic produce, agritourism services"
      />

      {/* Hero Section */}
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
              What We Offer
            </span>
            <h1 className="heading-1 text-white mt-2">Our Services</h1>
            <p className="text-white/80 mt-4 max-w-2xl mx-auto">
              From peaceful farm stays to exciting tours, discover everything
              Varshini Farm House has to offer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-24">
            {DEFAULT_SERVICES.map((service, index) => (
              <ScrollReveal
                key={service.slug}
                preset={index % 2 === 0 ? 'fadeLeft' : 'fadeRight'}
                duration={0.8}
              >
                <div
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <motion.img
                      src={serviceImages[index]}
                      alt={service.title}
                      className="rounded-2xl shadow-xl w-full"
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.7, ease: 'easeOut' }}
                    />
                  </div>
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <span className="text-secondary-400 text-sm font-medium tracking-wider uppercase">
                      Service {String(index + 1).padStart(2, '0')}
                    </span>
                    <h2 className="heading-2 mt-2 mb-4">{service.title}</h2>
                    <p className="text-body mb-6">{service.description}</p>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <svg
                            className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-gray-600">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <MagneticButton strength={0.2}>
                      <Button
                        to={`/services/${service.slug}`}
                        variant="primary"
                        icon={ArrowRight}
                        iconPosition="right"
                      >
                        Learn More
                      </Button>
                    </MagneticButton>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary-500 relative overflow-hidden">
        <FloatingParticles count={15} />
        <div className="container-custom text-center relative z-10">
          <ScrollReveal preset="fadeUp">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
              Ready to Book?
            </h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-8">
              Have questions about our services? Get in touch and we'll help you plan
              the perfect experience.
            </p>
            <MagneticButton strength={0.25}>
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
              >
                Contact Us
              </Button>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
