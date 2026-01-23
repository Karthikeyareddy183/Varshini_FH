import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Star, MapPin, Users, Calendar, Leaf } from 'lucide-react'
import SEO from '../components/ui/SEO'
import SectionHeader from '../components/ui/SectionHeader'
import Button from '../components/ui/Button'
import { TESTIMONIALS, DEFAULT_SERVICES } from '../lib/constants'

export default function Home() {
  return (
    <>
      <SEO
        title="Welcome"
        description="Varshini Farm House - Experience nature's luxury with farm stays, events, tours, and organic produce. Your perfect countryside escape awaits."
        keywords="farm house, farm stay, agritourism, events venue, organic produce, nature retreat"
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1920&q=80')",
          }}
        >
          <div className="overlay-dark" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-secondary-400 text-sm md:text-base font-medium tracking-wider uppercase mb-4">
              Welcome to
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6">
              Varshini Farm House
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Escape to nature's luxury. Experience authentic farm life with modern
              comfort, create unforgettable memories, and reconnect with the earth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/contact" variant="secondary" size="lg" icon={ArrowRight} iconPosition="right">
                Book Your Stay
              </Button>
              <Button to="/services" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary-500">
                Explore Services
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: MapPin, title: 'Scenic Location', text: 'Nestled in lush green countryside' },
              { icon: Users, title: 'Family Friendly', text: 'Activities for all ages' },
              { icon: Calendar, title: 'Event Hosting', text: 'Perfect venue for celebrations' },
              { icon: Leaf, title: 'Organic Farm', text: 'Fresh, chemical-free produce' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-primary-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-500" />
                </div>
                <h3 className="font-serif font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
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
              <Button to="/about" variant="primary" icon={ArrowRight} iconPosition="right">
                Learn More About Us
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800&q=80"
                alt="Varshini Farm House"
                className="rounded-2xl shadow-xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-secondary-400 text-white p-6 rounded-xl shadow-lg hidden md:block">
                <p className="text-3xl font-serif font-bold">10+</p>
                <p className="text-sm">Years of Excellence</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionHeader
            subtitle="What We Offer"
            title="Our Services"
            description="From peaceful stays to exciting farm experiences, discover everything Varshini Farm House has to offer."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {DEFAULT_SERVICES.map((service, index) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={`/services/${service.slug}`}
                  className="group block bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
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
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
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
                      Learn More <ArrowRight className="ml-1 w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section-padding bg-primary-500">
        <div className="container-custom">
          <SectionHeader
            subtitle="Visual Journey"
            title="Explore Our Farm"
            description="Get a glimpse of the beautiful experiences awaiting you at Varshini Farm House."
            light
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'photo-1500076656116-558758c991c1',
              'photo-1516253593875-bd7ba052fbc5',
              'photo-1510798831971-661eb04b3739',
              'photo-1464366400600-7168b8af9bc3',
            ].map((photo, index) => (
              <motion.div
                key={photo}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`overflow-hidden rounded-xl ${
                  index === 0 ? 'md:col-span-2 md:row-span-2' : ''
                }`}
              >
                <img
                  src={`https://images.unsplash.com/${photo}?w=600&q=80`}
                  alt="Farm gallery"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button
              to="/gallery"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-primary-500"
            >
              View Full Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <SectionHeader
            subtitle="Testimonials"
            title="What Our Guests Say"
            description="Don't just take our word for it. Here's what our guests have to say about their experience."
          />

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-secondary-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-500 font-semibold">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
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
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
                Ready to Experience Farm Life?
              </h2>
              <p className="text-white/90 mb-8">
                Book your stay today and create memories that will last a lifetime.
                We can't wait to welcome you to Varshini Farm House.
              </p>
              <Button to="/contact" variant="secondary" size="lg">
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
