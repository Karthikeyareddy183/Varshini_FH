import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import SEO from '../components/ui/SEO'
import Button from '../components/ui/Button'
import { CONTACT_INFO, SERVICE_TYPES } from '../lib/constants'
import { inquiriesApi } from '../lib/api'
import ScrollReveal from '../components/interactive/ScrollReveal'
import MagneticButton from '../components/interactive/MagneticButton'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service_type: '',
    preferred_dates: '',
    guests: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await inquiriesApi.submit(formData)
      setSubmitted(true)
      toast.success('Inquiry submitted successfully!')
    } catch (error) {
      toast.error(error.message || 'Failed to submit inquiry. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <>
        <SEO
          title="Thank You"
          description="Thank you for contacting Varshini Farm House."
        />
        <div className="min-h-screen flex items-center justify-center bg-neutral-50 pt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-md mx-4"
          >
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-primary-500" />
            </div>
            <h1 className="heading-2 mb-4">Thank You!</h1>
            <p className="text-body mb-8">
              We've received your inquiry and will get back to you within 24 hours.
            </p>
            <MagneticButton strength={0.2}>
              <Button to="/" variant="primary">
                Back to Home
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO
        title="Contact Us"
        description="Get in touch with Varshini Farm House. Book your stay, plan an event, or inquire about our services."
        keywords="contact, booking, inquiry, farm stay reservation"
      />

      {/* Hero */}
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
              Get in Touch
            </span>
            <h1 className="heading-1 text-white mt-2">Contact Us</h1>
            <p className="text-white/80 mt-4 max-w-2xl mx-auto">
              Ready to plan your visit? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <ScrollReveal preset="fadeLeft" duration={0.8} className="lg:col-span-1">
              <h2 className="heading-3 mb-6">Contact Information</h2>
              <div className="space-y-6">
                {[
                  { icon: MapPin, title: 'Address', content: CONTACT_INFO.address },
                  {
                    icon: Phone,
                    title: 'Phone',
                    content: CONTACT_INFO.phone,
                    href: `tel:${CONTACT_INFO.phone}`,
                  },
                  {
                    icon: Mail,
                    title: 'Email',
                    content: CONTACT_INFO.email,
                    href: `mailto:${CONTACT_INFO.email}`,
                  },
                  { icon: Clock, title: 'Hours', content: CONTACT_INFO.hours },
                ].map((item) => (
                  <motion.div
                    key={item.title}
                    className="flex gap-4"
                    whileHover={{ x: 2 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  >
                    <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-primary-500" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-gray-600 text-sm hover:text-primary-500 transition-colors"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <p className="text-gray-600 text-sm">{item.content}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map */}
              <div className="mt-8 rounded-xl overflow-hidden shadow-lg h-64">
                <iframe
                  src={CONTACT_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Location Map"
                />
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal preset="fadeRight" duration={0.8} delay={0.1} className="lg:col-span-2">
              <div className="bg-neutral-50 rounded-2xl p-8 md:p-10">
                <h2 className="heading-3 mb-2">Send Us an Inquiry</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="label">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="label">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label htmlFor="service_type" className="label">
                        Service Interest *
                      </label>
                      <select
                        id="service_type"
                        name="service_type"
                        required
                        value={formData.service_type}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">Select a service</option>
                        {SERVICE_TYPES.map((type) => (
                          <option key={type.value} value={type.value}>
                            {type.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="preferred_dates" className="label">
                        Preferred Dates
                      </label>
                      <input
                        type="text"
                        id="preferred_dates"
                        name="preferred_dates"
                        value={formData.preferred_dates}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="e.g., Dec 20-22, 2024"
                      />
                    </div>
                    <div>
                      <label htmlFor="guests" className="label">
                        Number of Guests
                      </label>
                      <input
                        type="number"
                        id="guests"
                        name="guests"
                        min="1"
                        value={formData.guests}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="How many guests?"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="label">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className="input-field resize-none"
                      placeholder="Tell us about your requirements..."
                    />
                  </div>

                  <MagneticButton strength={0.15}>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      loading={loading}
                      icon={Send}
                      iconPosition="right"
                      className="w-full md:w-auto"
                    >
                      Submit Inquiry
                    </Button>
                  </MagneticButton>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  )
}
