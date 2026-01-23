import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'
import { DEFAULT_SERVICES } from '../lib/constants'

const serviceImages = {
  'farm-stays': 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&q=80',
  'events': 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200&q=80',
  'farm-tours': 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=1200&q=80',
  'organic-produce': 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=1200&q=80',
}

const additionalInfo = {
  'farm-stays': {
    pricing: 'Starting from ₹3,500 per night',
    availability: 'Year-round',
    capacity: 'Up to 20 guests',
  },
  'events': {
    pricing: 'Custom packages available',
    availability: 'Advance booking required',
    capacity: 'Up to 200 guests',
  },
  'farm-tours': {
    pricing: '₹500 per person',
    availability: 'Daily tours at 10 AM & 3 PM',
    capacity: 'Groups of 5-30',
  },
  'organic-produce': {
    pricing: 'Market rates',
    availability: 'Seasonal produce',
    capacity: 'Bulk orders welcome',
  },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = DEFAULT_SERVICES.find((s) => s.slug === slug)

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-2 mb-4">Service Not Found</h1>
          <Button to="/services" variant="primary">
            View All Services
          </Button>
        </div>
      </div>
    )
  }

  const info = additionalInfo[slug] || {}

  return (
    <>
      <SEO
        title={service.title}
        description={service.description}
        keywords={`${service.title.toLowerCase()}, varshini farm house, agritourism`}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${serviceImages[slug]}')` }}
        >
          <div className="overlay-dark" />
        </div>
        <div className="relative z-10 container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link
              to="/services"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Services
            </Link>
            <h1 className="heading-1 text-white">{service.title}</h1>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="heading-3 mb-6">About This Service</h2>
                <p className="text-body mb-8">{service.description}</p>

                <h3 className="font-serif font-semibold text-xl mb-4">
                  What's Included
                </h3>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-4 h-4 text-primary-500" />
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-neutral-50 rounded-xl p-6 mb-8">
                  <h3 className="font-serif font-semibold text-xl mb-4">
                    Important Information
                  </h3>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {Object.entries(info).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-sm text-gray-500 capitalize mb-1">
                          {key}
                        </p>
                        <p className="font-medium text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <img
                  src={serviceImages[slug]}
                  alt={service.title}
                  className="rounded-xl shadow-lg w-full"
                />
              </motion.div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="sticky top-24"
              >
                <div className="bg-primary-500 text-white rounded-2xl p-8 mb-6">
                  <h3 className="font-serif font-semibold text-xl mb-4">
                    Interested?
                  </h3>
                  <p className="text-white/80 mb-6">
                    Send us an inquiry and we'll get back to you with availability
                    and pricing details.
                  </p>
                  <Button
                    to="/contact"
                    variant="secondary"
                    className="w-full"
                    icon={ArrowRight}
                    iconPosition="right"
                  >
                    Send Inquiry
                  </Button>
                </div>

                <div className="bg-neutral-50 rounded-2xl p-8">
                  <h3 className="font-serif font-semibold text-lg mb-4">
                    Other Services
                  </h3>
                  <ul className="space-y-3">
                    {DEFAULT_SERVICES.filter((s) => s.slug !== slug).map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={`/services/${s.slug}`}
                          className="flex items-center justify-between text-gray-700 hover:text-primary-500 transition-colors"
                        >
                          <span>{s.title}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
