import { motion } from 'framer-motion'
import { Heart, Leaf, Users, Award } from 'lucide-react'
import SEO from '../components/ui/SEO'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import ScrollReveal, { StaggerContainer, StaggerItem } from '../components/interactive/ScrollReveal'
import InteractiveCard from '../components/interactive/InteractiveCard'
import MagneticButton from '../components/interactive/MagneticButton'
import FloatingParticles from '../components/interactive/FloatingParticles'

const values = [
  {
    icon: Heart,
    title: 'Warm Hospitality',
    description:
      'We treat every guest like family, ensuring your stay is comfortable and memorable.',
  },
  {
    icon: Leaf,
    title: 'Sustainability',
    description:
      'Our farm practices are designed to nurture the earth while providing the best produce.',
  },
  {
    icon: Users,
    title: 'Community',
    description:
      'We believe in building connections—between people and between humans and nature.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description:
      'From our accommodations to our produce, we strive for quality in everything we do.',
  },
]

const milestones = [
  { year: '2014', event: 'Varshini Farm House established' },
  { year: '2016', event: 'Opened farm stay accommodations' },
  { year: '2018', event: 'Launched organic produce program' },
  { year: '2020', event: 'Expanded event hosting services' },
  { year: '2023', event: 'Celebrated 10,000+ happy guests' },
]

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Varshini Farm House - our story, values, and commitment to providing exceptional farm experiences."
        keywords="about varshini farm house, our story, farm history, agritourism"
      />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')",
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
              Our Story
            </span>
            <h1 className="heading-1 text-white mt-2">About Varshini Farm House</h1>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal preset="fadeLeft" duration={0.8}>
              <motion.img
                src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800&q=80"
                alt="Our farm"
                className="rounded-2xl shadow-xl"
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              />
            </ScrollReveal>
            <ScrollReveal preset="fadeRight" duration={0.8} delay={0.1}>
              <span className="text-secondary-400 text-sm font-medium tracking-wider uppercase">
                Since 2014
              </span>
              <h2 className="heading-2 mt-2 mb-6">Our Journey</h2>
              <div className="space-y-4 text-body">
                <p>
                  Varshini Farm House began as a dream to create a space where people
                  could escape the chaos of urban life and reconnect with nature. What
                  started as a small family farm has grown into a beloved destination
                  for travelers seeking authentic rural experiences.
                </p>
                <p>
                  Our founders believed that the simple pleasures of farm life—fresh
                  air, open spaces, and the rhythm of nature—could offer healing and
                  joy to anyone who visited. This belief continues to guide everything
                  we do.
                </p>
                <p>
                  Today, we welcome thousands of guests each year, from families
                  looking for weekend getaways to couples celebrating special moments.
                  Each visit reinforces our commitment to providing warm hospitality
                  and unforgettable experiences.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <ScrollReveal preset="blur">
            <SectionHeader
              subtitle="What We Believe"
              title="Our Core Values"
              description="These principles guide everything we do at Varshini Farm House."
            />
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.1} className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <StaggerItem key={value.title} preset="fadeUp">
                <InteractiveCard>
                  <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                    <motion.div
                      className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4"
                      whileHover={{ scale: 1.04, backgroundColor: 'rgba(45,90,61,0.1)' }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                      <value.icon className="w-8 h-8 text-primary-500" />
                    </motion.div>
                    <h3 className="font-serif font-semibold text-lg mb-3">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 text-sm">{value.description}</p>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <ScrollReveal preset="blur">
            <SectionHeader
              subtitle="Our Journey"
              title="Milestones"
              description="Key moments in our journey from a small farm to a beloved destination."
            />
          </ScrollReveal>

          <div className="max-w-3xl mx-auto">
            {milestones.map((milestone, index) => (
              <ScrollReveal
                key={milestone.year}
                preset={index % 2 === 0 ? 'fadeLeft' : 'fadeRight'}
                delay={index * 0.08}
              >
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <motion.div
                      className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-sm"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5, ease: 'easeOut' }}
                    >
                      {milestone.year}
                    </motion.div>
                    {index < milestones.length - 1 && (
                      <div className="w-0.5 h-full bg-primary-200 mt-2" />
                    )}
                  </div>
                  <div className="bg-neutral-50 rounded-xl p-6 flex-1">
                    <p className="text-gray-700 font-medium">{milestone.event}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Farm Features */}
      <section className="section-padding bg-primary-500 text-white relative overflow-hidden">
        <FloatingParticles count={20} />
        <div className="container-custom relative z-10">
          <StaggerContainer staggerDelay={0.15} className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { number: '50+', label: 'Acres of Land' },
              { number: '10,000+', label: 'Happy Guests' },
              { number: '10+', label: 'Years of Service' },
            ].map((stat) => (
              <StaggerItem key={stat.label} preset="scaleUp">
                <div>
                  <p className="text-5xl md:text-6xl font-serif font-bold text-secondary-400">
                    {stat.number}
                  </p>
                  <p className="text-white/80 mt-2">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom text-center">
          <ScrollReveal preset="fadeUp">
            <h2 className="heading-2 mb-4">Ready to Visit?</h2>
            <p className="text-body max-w-2xl mx-auto mb-8">
              We'd love to welcome you to Varshini Farm House. Reach out to plan your
              perfect countryside escape.
            </p>
            <MagneticButton strength={0.2}>
              <Button to="/contact" variant="primary" size="lg">
                Contact Us
              </Button>
            </MagneticButton>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
