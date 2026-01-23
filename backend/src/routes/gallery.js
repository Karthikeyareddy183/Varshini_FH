import { Router } from 'express'
import { supabase, isSupabaseConfigured } from '../config/supabase.js'
import { requireAuth } from '../middleware/auth.js'
import { validate, gallerySchema } from '../middleware/validate.js'
import { asyncHandler, AppError } from '../middleware/errorHandler.js'

const router = Router()

// Mock gallery data
let mockGallery = [
  { id: '1', image_url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800', alt_text: 'Farm landscape', category: 'property', display_order: 1 },
  { id: '2', image_url: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800', alt_text: 'Farm cottage', category: 'property', display_order: 2 },
  { id: '3', image_url: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800', alt_text: 'Cozy bedroom', category: 'property', display_order: 3 },
  { id: '4', image_url: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800', alt_text: 'Outdoor event', category: 'experience', display_order: 4 },
  { id: '5', image_url: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800', alt_text: 'Fresh produce', category: 'experience', display_order: 5 },
  { id: '6', image_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800', alt_text: 'Sunrise view', category: 'property', display_order: 6 },
  { id: '7', image_url: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=800', alt_text: 'Farm animals', category: 'experience', display_order: 7 },
  { id: '8', image_url: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800', alt_text: 'Garden path', category: 'property', display_order: 8 },
]

// Get all gallery images (public)
router.get(
  '/',
  asyncHandler(async (req, res) => {
    const { category } = req.query

    if (isSupabaseConfigured()) {
      let query = supabase
        .from('gallery_images')
        .select('*')
        .order('display_order', { ascending: true })

      if (category && category !== 'all') {
        query = query.eq('category', category)
      }

      const { data, error } = await query

      if (error) throw new AppError(error.message, 400, 'DB_ERROR')

      res.json({ images: data.length ? data : mockGallery })
    } else {
      let images = mockGallery
      if (category && category !== 'all') {
        images = images.filter((img) => img.category === category)
      }
      res.json({ images })
    }
  })
)

// Add gallery image (admin only)
router.post(
  '/',
  requireAuth,
  validate(gallerySchema),
  asyncHandler(async (req, res) => {
    const imageData = {
      ...req.body,
      display_order: req.body.display_order || mockGallery.length + 1,
      created_at: new Date().toISOString(),
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('gallery_images')
        .insert([imageData])
        .select()
        .single()

      if (error) throw new AppError(error.message, 400, 'DB_ERROR')

      res.status(201).json({ message: 'Image added', image: data })
    } else {
      const newImage = { id: Date.now().toString(), ...imageData }
      mockGallery.push(newImage)
      res.status(201).json({ message: 'Image added', image: newImage })
    }
  })
)

// Update gallery image (admin only)
router.put(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('gallery_images')
        .update(req.body)
        .eq('id', id)
        .select()
        .single()

      if (error) throw new AppError('Failed to update image', 400, 'DB_ERROR')

      res.json({ message: 'Image updated', image: data })
    } else {
      const index = mockGallery.findIndex((img) => img.id === id)
      if (index === -1) throw new AppError('Image not found', 404, 'NOT_FOUND')

      mockGallery[index] = { ...mockGallery[index], ...req.body }
      res.json({ message: 'Image updated', image: mockGallery[index] })
    }
  })
)

// Delete gallery image (admin only)
router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('gallery_images').delete().eq('id', id)

      if (error) throw new AppError('Failed to delete image', 400, 'DB_ERROR')
    } else {
      mockGallery = mockGallery.filter((img) => img.id !== id)
    }

    res.json({ message: 'Image deleted' })
  })
)

export default router
