import { useState, useEffect } from 'react'
import { useAuth } from '@clerk/clerk-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit, Trash2, X, Save, GripVertical } from 'lucide-react'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import Button from '../../components/ui/Button'
import { servicesApi } from '../../lib/api'
import { DEFAULT_SERVICES } from '../../lib/constants'

export default function AdminServices() {
  const { getToken } = useAuth()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingService, setEditingService] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const data = await servicesApi.getAll()
      setServices(data.services?.length ? data.services : DEFAULT_SERVICES)
    } catch (error) {
      // Use default services if API fails
      setServices(DEFAULT_SERVICES)
    } finally {
      setLoading(false)
    }
  }

  const openModal = (service = null) => {
    setEditingService(
      service || {
        title: '',
        slug: '',
        description: '',
        features: [''],
        image_url: '',
        is_active: true,
      }
    )
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setEditingService(null)
    setIsModalOpen(false)
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setEditingService((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleFeatureChange = (index, value) => {
    setEditingService((prev) => ({
      ...prev,
      features: prev.features.map((f, i) => (i === index ? value : f)),
    }))
  }

  const addFeature = () => {
    setEditingService((prev) => ({
      ...prev,
      features: [...prev.features, ''],
    }))
  }

  const removeFeature = (index) => {
    setEditingService((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }))
  }

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const saveService = async () => {
    if (!editingService.title || !editingService.description) {
      toast.error('Please fill in required fields')
      return
    }

    try {
      const token = await getToken()
      const serviceData = {
        ...editingService,
        slug: editingService.slug || generateSlug(editingService.title),
        features: editingService.features.filter((f) => f.trim()),
      }

      if (editingService.id) {
        await servicesApi.update(editingService.id, serviceData, token)
        setServices((prev) =>
          prev.map((s) => (s.id === editingService.id ? serviceData : s))
        )
        toast.success('Service updated')
      } else {
        const newService = await servicesApi.create(serviceData, token)
        setServices((prev) => [...prev, newService.service])
        toast.success('Service created')
      }
      closeModal()
    } catch (error) {
      toast.error('Failed to save service')
    }
  }

  const deleteService = async (id) => {
    if (!confirm('Are you sure you want to delete this service?')) return

    try {
      const token = await getToken()
      await servicesApi.delete(id, token)
      setServices((prev) => prev.filter((s) => s.id !== id))
      toast.success('Service deleted')
    } catch (error) {
      toast.error('Failed to delete service')
    }
  }

  if (loading) {
    return <LoadingSpinner className="py-20" />
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="heading-2">Services</h1>
          <p className="text-gray-600 mt-1">Manage your service offerings</p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => openModal()}>
          Add Service
        </Button>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id || service.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <div className="aspect-video relative overflow-hidden bg-gray-100">
              {service.image_url ? (
                <img
                  src={service.image_url}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No image
                </div>
              )}
              {service.is_active === false && (
                <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  Inactive
                </div>
              )}
            </div>
            <div className="p-6">
              <h3 className="font-serif font-semibold text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {service.description}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  icon={Edit}
                  onClick={() => openModal(service)}
                >
                  Edit
                </Button>
                {service.id && (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={Trash2}
                    onClick={() => deleteService(service.id)}
                    className="text-red-500 hover:bg-red-50"
                  >
                    Delete
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isModalOpen && editingService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="font-serif font-semibold text-xl">
                  {editingService.id ? 'Edit Service' : 'Add Service'}
                </h2>
                <button
                  onClick={closeModal}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Title */}
                <div>
                  <label className="label">Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={editingService.title}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="e.g., Farm Stays"
                  />
                </div>

                {/* Slug */}
                <div>
                  <label className="label">URL Slug</label>
                  <input
                    type="text"
                    name="slug"
                    value={editingService.slug}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Auto-generated from title"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Leave blank to auto-generate
                  </p>
                </div>

                {/* Description */}
                <div>
                  <label className="label">Description *</label>
                  <textarea
                    name="description"
                    value={editingService.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="input-field resize-none"
                    placeholder="Describe this service..."
                  />
                </div>

                {/* Image URL */}
                <div>
                  <label className="label">Image URL</label>
                  <input
                    type="url"
                    name="image_url"
                    value={editingService.image_url || ''}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="https://..."
                  />
                </div>

                {/* Features */}
                <div>
                  <label className="label">Features</label>
                  <div className="space-y-2">
                    {editingService.features?.map((feature, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={feature}
                          onChange={(e) =>
                            handleFeatureChange(index, e.target.value)
                          }
                          className="input-field flex-1"
                          placeholder="Feature description"
                        />
                        <button
                          type="button"
                          onClick={() => removeFeature(index)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                    <button
                      type="button"
                      onClick={addFeature}
                      className="text-primary-500 text-sm hover:underline"
                    >
                      + Add feature
                    </button>
                  </div>
                </div>

                {/* Active Toggle */}
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="is_active"
                    id="is_active"
                    checked={editingService.is_active !== false}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-primary-500 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="is_active" className="text-gray-700">
                    Active (visible on website)
                  </label>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 p-6 border-t bg-gray-50">
                <Button
                  variant="primary"
                  icon={Save}
                  onClick={saveService}
                  className="flex-1"
                >
                  Save Service
                </Button>
                <Button variant="ghost" onClick={closeModal}>
                  Cancel
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
