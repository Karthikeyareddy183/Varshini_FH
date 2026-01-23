import { Router } from 'express'
import { supabase, isSupabaseConfigured } from '../config/supabase.js'
import { requireAuth } from '../middleware/auth.js'
import { validate, serviceSchema } from '../middleware/validate.js'
import { asyncHandler, AppError } from '../middleware/errorHandler.js'

const router = Router()

// Default services data
let mockServices = [
  {
    id: '1',
    slug: 'farm-stays',
    title: 'Farm Stays',
    description: 'Experience the tranquility of rural life with our luxurious farm stay accommodations. Wake up to birdsong, enjoy farm-fresh breakfasts, and unwind in nature.',
    features: [
      'Comfortable cottages with modern amenities',
      'Farm-fresh breakfast included',
      'Evening bonfire sessions',
      'Nature walks and bird watching',
      'Complimentary WiFi',
    ],
    image_url: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
    display_order: 1,
    is_active: true,
  },
  {
    id: '2',
    slug: 'events',
    title: 'Events & Celebrations',
    description: 'Host your special occasions in our picturesque farm setting. From intimate weddings to corporate retreats, we provide the perfect backdrop for memorable events.',
    features: [
      'Scenic outdoor venues',
      'Customizable event packages',
      'Professional catering services',
      'Accommodation for guests',
      'Event planning assistance',
    ],
    image_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
    display_order: 2,
    is_active: true,
  },
  {
    id: '3',
    slug: 'farm-tours',
    title: 'Farm Tours & Activities',
    description: 'Discover the joy of farm life with our guided tours and hands-on activities. Perfect for families, schools, and anyone curious about sustainable agriculture.',
    features: [
      'Guided farm walks',
      'Animal feeding experiences',
      'Organic farming demonstrations',
      'Seasonal harvesting activities',
      'Farm-to-table cooking classes',
    ],
    image_url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800',
    display_order: 3,
    is_active: true,
  },
  {
    id: '4',
    slug: 'organic-produce',
    title: 'Organic Produce',
    description: 'Take home the freshest organic vegetables, fruits, and farm products. All grown using sustainable practices without harmful chemicals.',
    features: [
      'Seasonal vegetables and fruits',
      'Fresh dairy products',
      'Organic honey and jams',
      'Farm-fresh eggs',
      'Pickup and delivery options',
    ],
    image_url: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
    display_order: 4,
    is_active: true,
  },
]

// Get all services (public)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true })

      if (error) throw new AppError(error.message, 400, 'DB_ERROR')

      res.json({ services: data.length ? data : mockServices })
    } else {
      res.json({ services: mockServices.filter((s) => s.is_active) })
    }
  })
)

// Get service by slug (public)
router.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const { slug } = req.params

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('slug', slug)
        .single()

      if (error) {
        // Fallback to mock data
        const service = mockServices.find((s) => s.slug === slug)
        if (!service) throw new AppError('Service not found', 404, 'NOT_FOUND')
        return res.json({ service })
      }

      res.json({ service: data })
    } else {
      const service = mockServices.find((s) => s.slug === slug)
      if (!service) throw new AppError('Service not found', 404, 'NOT_FOUND')
      res.json({ service })
    }
  })
)

// Create service (admin only)
router.post(
  '/',
  requireAuth,
  validate(serviceSchema),
  asyncHandler(async (req, res) => {
    const serviceData = {
      ...req.body,
      slug: req.body.slug || generateSlug(req.body.title),
      is_active: req.body.is_active !== false,
      display_order: req.body.display_order || mockServices.length + 1,
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('services')
        .insert([serviceData])
        .select()
        .single()

      if (error) throw new AppError(error.message, 400, 'DB_ERROR')

      res.status(201).json({ message: 'Service created', service: data })
    } else {
      const newService = { id: Date.now().toString(), ...serviceData }
      mockServices.push(newService)
      res.status(201).json({ message: 'Service created', service: newService })
    }
  })
)

// Update service (admin only)
router.put(
  '/:id',
  requireAuth,
  validate(serviceSchema),
  asyncHandler(async (req, res) => {
    const { id } = req.params

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('services')
        .update(req.body)
        .eq('id', id)
        .select()
        .single()

      if (error) throw new AppError('Failed to update service', 400, 'DB_ERROR')

      res.json({ message: 'Service updated', service: data })
    } else {
      const index = mockServices.findIndex((s) => s.id === id)
      if (index === -1) throw new AppError('Service not found', 404, 'NOT_FOUND')

      mockServices[index] = { ...mockServices[index], ...req.body }
      res.json({ message: 'Service updated', service: mockServices[index] })
    }
  })
)

// Delete service (admin only)
router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('services').delete().eq('id', id)

      if (error) throw new AppError('Failed to delete service', 400, 'DB_ERROR')
    } else {
      mockServices = mockServices.filter((s) => s.id !== id)
    }

    res.json({ message: 'Service deleted' })
  })
)

// Helper function
function generateSlug(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export default router
