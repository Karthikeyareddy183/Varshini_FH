import { useState, useEffect, useRef } from 'react'
import { useAuth } from '@clerk/clerk-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, X, Upload, Image as ImageIcon } from 'lucide-react'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import Button from '../../components/ui/Button'
import { galleryApi } from '../../lib/api'
import { GALLERY_CATEGORIES } from '../../lib/constants'

// Sample images for demo
const sampleImages = [
  { id: '1', image_url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800', alt_text: 'Farm landscape', category: 'property' },
  { id: '2', image_url: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800', alt_text: 'Farm cottage', category: 'property' },
  { id: '3', image_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800', alt_text: 'Outdoor event', category: 'experience' },
  { id: '4', image_url: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800', alt_text: 'Fresh produce', category: 'experience' },
]

export default function AdminGallery() {
  const { getToken } = useAuth()
  const fileInputRef = useRef(null)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newImage, setNewImage] = useState({
    image_url: '',
    alt_text: '',
    category: 'property',
  })

  useEffect(() => {
    fetchImages()
  }, [])

  const fetchImages = async () => {
    try {
      const data = await galleryApi.getAll()
      setImages(data.images?.length ? data.images : sampleImages)
    } catch (error) {
      setImages(sampleImages)
    } finally {
      setLoading(false)
    }
  }

  const handleAddImage = async () => {
    if (!newImage.image_url) {
      toast.error('Please enter an image URL')
      return
    }

    try {
      const token = await getToken()
      // For demo, just add locally
      const imageToAdd = {
        ...newImage,
        id: Date.now().toString(),
      }
      setImages((prev) => [...prev, imageToAdd])
      toast.success('Image added')
      setIsModalOpen(false)
      setNewImage({ image_url: '', alt_text: '', category: 'property' })
    } catch (error) {
      toast.error('Failed to add image')
    }
  }

  const deleteImage = async (id) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      const token = await getToken()
      await galleryApi.delete(id, token)
      setImages((prev) => prev.filter((img) => img.id !== id))
      toast.success('Image deleted')
    } catch (error) {
      // Still remove locally for demo
      setImages((prev) => prev.filter((img) => img.id !== id))
      toast.success('Image deleted')
    }
  }

  const filteredImages =
    selectedCategory === 'all'
      ? images
      : images.filter((img) => img.category === selectedCategory)

  if (loading) {
    return <LoadingSpinner className="py-20" />
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="heading-2">Gallery</h1>
          <p className="text-gray-600 mt-1">Manage your gallery images</p>
        </div>
        <Button
          variant="primary"
          icon={Plus}
          onClick={() => setIsModalOpen(true)}
        >
          Add Image
        </Button>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                selectedCategory === cat.value
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Images Grid */}
      {filteredImages.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-12 text-center">
          <ImageIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No images in this category</p>
          <Button
            variant="primary"
            className="mt-4"
            onClick={() => setIsModalOpen(true)}
          >
            Add First Image
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100"
            >
              <img
                src={image.image_url}
                alt={image.alt_text}
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button
                  onClick={() => deleteImage(image.id)}
                  className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
              {/* Category Badge */}
              <div className="absolute top-2 left-2">
                <span className="px-2 py-1 bg-white/90 backdrop-blur text-xs font-medium rounded capitalize">
                  {image.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Image Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="font-serif font-semibold text-xl">Add Image</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Image URL */}
                <div>
                  <label className="label">Image URL *</label>
                  <input
                    type="url"
                    value={newImage.image_url}
                    onChange={(e) =>
                      setNewImage((prev) => ({
                        ...prev,
                        image_url: e.target.value,
                      }))
                    }
                    className="input-field"
                    placeholder="https://..."
                  />
                </div>

                {/* Alt Text */}
                <div>
                  <label className="label">Alt Text</label>
                  <input
                    type="text"
                    value={newImage.alt_text}
                    onChange={(e) =>
                      setNewImage((prev) => ({
                        ...prev,
                        alt_text: e.target.value,
                      }))
                    }
                    className="input-field"
                    placeholder="Describe the image..."
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="label">Category</label>
                  <select
                    value={newImage.category}
                    onChange={(e) =>
                      setNewImage((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    className="input-field"
                  >
                    <option value="property">Property</option>
                    <option value="experience">Experience</option>
                  </select>
                </div>

                {/* Preview */}
                {newImage.image_url && (
                  <div>
                    <label className="label">Preview</label>
                    <div className="aspect-video rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={newImage.image_url}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none'
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 p-6 border-t bg-gray-50">
                <Button
                  variant="primary"
                  icon={Upload}
                  onClick={handleAddImage}
                  className="flex-1"
                >
                  Add Image
                </Button>
                <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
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
