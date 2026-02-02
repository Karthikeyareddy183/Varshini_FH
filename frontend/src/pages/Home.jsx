import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Users, Calendar, Leaf } from 'lucide-react'
import SEO from '../components/ui/SEO'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import { TESTIMONIALS, DEFAULT_SERVICES } from '../lib/constants'

// Interactive components
import ParallaxHero from '../components/interactive/ParallaxHero'
import FloatingParticles from '../components/interactive/FloatingParticles'
import MagneticButton from '../components/interactive/MagneticButton'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/interactive/ScrollReveal'
import InteractiveCard from '../components/interactive/InteractiveCard'
import TestimonialSlider from '../components/interactive/TestimonialSlider'

export default function Home() {
  return (
    <>
      <SEO
        title="Welcome"
        description="Varshini Farm House - Experience nature's luxury with farm stays, events, tours, and organic produce. Your perfect countryside escape awaits."
        keywords="farm house, farm stay, agritourism, events venue, organic produce, nature retreat"
      />

      {/* Hero Section with Parallax + Particles */}
      <ParallaxHero>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block text-secondary-400 text-sm md:text-base font-medium tracking-wider uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Welcome to
          </motion.span>

          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Varshini Farm House
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            Escape to nature's luxury. Experience authentic farm life with modern
            comfort, create unforgettable memories, and reconnect with the earth.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
          >
            <MagneticButton strength={0.25}>
              <Button to="/contact" variant="secondary" size="lg" icon={ArrowRight} iconPosition="right">
                Book Your Stay
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.25}>
              <Button to="/services" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-500">
                Explore Services
              </Button>
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1 h-2 bg-white/50 rounded-full"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </div>
        </motion.div>
      </ParallaxHero>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <StaggerContainer staggerDelay={0.12} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: 'Scenic Location', text: 'Nestled in lush green countryside' },
              { icon: Users, title: 'Family Friendly', text: 'Activities for all ages' },
              { icon: Calendar, title: 'Event Hosting', text: 'Perfect venue for celebrations' },
              { icon: Leaf, title: 'Organic Farm', text: 'Fresh, chemical-free produce' },
            ].map((feature) => (
              <StaggerItem key={feature.title} preset="fadeUp">
                <div className="text-center p-6 group">
                  <motion.div
                    className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4"
                    whileHover={{ scale: 1.04, backgroundColor: 'rgba(45,90,61,0.1)' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <feature.icon className="w-8 h-8 text-primary-500 transition-transform duration-500 group-hover:scale-105" />
                  </motion.div>
                  <h3 className="font-serif font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal preset="fadeLeft" duration={0.8}>
              <span className="text-secondary-400 text-sm font-medium tracking-wider uppercase">
                Our Story
              </span>
              <h2 className="heading-2 mt-2 mb-6">
                A Sanctuary of Peace and Natural Beauty
              </h2>
              <p className="text-body mb-6">
                Varshini Farm House is more than just a destination—it's an experience
                that reconnects you with nature's rhythm. Spread across acres of lush
                greenery, our farm offers a tranquil escape from the hustle of city life.
              </p>
              <p className="text-body mb-8">
                Whether you're seeking a peaceful retreat, planning a celebration, or
                looking to experience authentic farm life, we welcome you with open arms.
              </p>
              <MagneticButton strength={0.2}>
                <Button to="/about" variant="primary" icon={ArrowRight} iconPosition="right">
                  Learn More About Us
                </Button>
              </MagneticButton>
            </ScrollReveal>

            <ScrollReveal preset="fadeRight" duration={0.8} delay={0.15}>
              <div className="relative">
                <motion.img
                  src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800&q=80"
                  alt="Varshini Farm House"
                  className="rounded-2xl shadow-xl w-full"
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
                <motion.div
                  className="absolute -bottom-6 -left-6 bg-secondary-400 text-white p-6 rounded-xl shadow-lg hidden md:block"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, type: 'spring' }}
                >
                  <p className="text-3xl font-serif font-bold">10+</p>
                  <p className="text-sm">Years of Excellence</p>
                </motion.div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Section with Interactive Cards */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal preset="blur">
            <SectionHeader
              subtitle="What We Offer"
              title="Our Services"
              description="From peaceful stays to exciting farm experiences, discover everything Varshini Farm House has to offer."
            />
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEFAULT_SERVICES.map((service, index) => (
              <StaggerItem key={service.slug} preset="fadeUp">
                <InteractiveCard>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <motion.img
                        src={`https://images.unsplash.com/photo-${
                          index === 0
                            ? '1510798831971-661eb04b3739'
                            : index === 1
                            ? '1464366400600-7168b8af9bc3'
                            : index === 2
                            ? '1500076656116-558758c991c1'
                            : '1488459716781-31db52582fe9'
                        }?w=400&q=80`}
                        alt={service.title}
                        className="w-full h-full object-cover"
                        whileHover={{ scale: 1.03 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-serif font-semibold text-lg mb-2 group-hover:text-primary-500 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 text-sm line-clamp-2">
                        {service.description}
                      </p>
                      <span className="inline-flex items-center mt-4 text-primary-500 text-sm font-medium">
                        Learn More <ArrowRight className="ml-1 w-4 h-4 transition-transform duration-500 group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Gallery Preview with particles */}
      <section className="section-padding bg-primary-500 relative overflow-hidden">
        {/* Particles on the gallery section */}
        <FloatingParticles count={20} />

        <div className="container-custom relative z-10">
          <ScrollReveal preset="blur">
            <SectionHeader
              subtitle="Visual Journey"
              title="Explore Our Farm"
              description="Get a glimpse of the beautiful experiences awaiting you at Varshini Farm House."
              light
            />
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.1} className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'photo-1500076656116-558758c991c1',
              'photo-1516253593875-bd7ba052fbc5',
              'photo-1510798831971-661eb04b3739',
              'photo-1464366400600-7168b8af9bc3',
            ].map((photo, index) => (
              <StaggerItem
                key={photo}
                preset="scaleUp"
              >
                <div
                  className={`overflow-hidden rounded-xl ${
                    index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                  }`}
                >
                  <motion.img
                    src={`https://images.unsplash.com/${photo}?w=600&q=80`}
                    alt="Farm gallery"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <ScrollReveal preset="fadeUp" delay={0.3}>
            <div className="text-center mt-8">
              <MagneticButton strength={0.2}>
                <Button
                  to="/gallery"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-primary-500"
                >
                  View Full Gallery
                </Button>
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <ScrollReveal preset="blur">
            <SectionHeader
              subtitle="Testimonials"
              title="What Our Guests Say"
              description="Don't just take our word for it. Here's what our guests have to say about their experience."
            />
          </ScrollReveal>

          <ScrollReveal preset="fadeUp" delay={0.15}>
            <div className="px-6 md:px-8">
              <TestimonialSlider testimonials={TESTIMONIALS} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal preset="scaleUp" duration={0.8}>
            <div
              className="relative rounded-3xl overflow-hidden py-16 px-8 md:py-24 md:px-16"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="overlay-dark rounded-3xl" />
              <FloatingParticles count={15} />
              <div className="relative z-10 text-center max-w-2xl mx-auto">
                <motion.h2
                  className="text-3xl md:text-4xl font-serif font-bold text-white mb-4"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                >
                  Ready to Experience Farm Life?
                </motion.h2>
                <motion.p
                  className="text-white/90 mb-8"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 }}
                >
                  Book your stay today and create memories that will last a lifetime.
                  We can't wait to welcome you to Varshini Farm House.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  <MagneticButton strength={0.3}>
                    <Button to="/contact" variant="secondary" size="lg">
                      Get in Touch
                    </Button>
                  </MagneticButton>
                </motion.div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
