import { Router } from 'express'
import { supabase, isSupabaseConfigured } from '../config/supabase.js'
import { requireAuth } from '../middleware/auth.js'
import { validate, inquirySchema, statusUpdateSchema } from '../middleware/validate.js'
import { asyncHandler, AppError } from '../middleware/errorHandler.js'

const router = Router()

// Mock data for development without Supabase
let mockInquiries = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '+91 98765 43210',
    service_type: 'stay',
    preferred_dates: 'Dec 20-22, 2024',
    guests: 4,
    message: 'Looking forward to a peaceful weekend with family.',
    status: 'new',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Rahul Mehta',
    email: 'rahul@example.com',
    phone: '+91 87654 32109',
    service_type: 'event',
    preferred_dates: 'Jan 15, 2025',
    guests: 50,
    message: 'Planning an anniversary celebration for my parents.',
    status: 'contacted',
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
]

// Submit inquiry (public)
router.post(
  '/',
  validate(inquirySchema),
  asyncHandler(async (req, res) => {
    const inquiryData = {
      ...req.body,
      status: 'new',
      guests: req.body.guests ? parseInt(req.body.guests, 10) : null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('inquiries')
        .insert([inquiryData])
        .select()
        .single()

      if (error) throw new AppError(error.message, 400, 'DB_ERROR')

      res.status(201).json({
        message: 'Inquiry submitted successfully',
        inquiry: data,
      })
    } else {
      // Mock mode
      const newInquiry = { id: Date.now().toString(), ...inquiryData }
      mockInquiries.unshift(newInquiry)

      res.status(201).json({
        message: 'Inquiry submitted successfully',
        inquiry: newInquiry,
      })
    }
  })
)

// Get all inquiries (admin only)
router.get(
  '/',
  requireAuth,
  asyncHandler(async (req, res) => {
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw new AppError(error.message, 400, 'DB_ERROR')

      res.json({ inquiries: data })
    } else {
      res.json({ inquiries: mockInquiries })
    }
  })
)

// Get single inquiry (admin only)
router.get(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw new AppError('Inquiry not found', 404, 'NOT_FOUND')

      res.json({ inquiry: data })
    } else {
      const inquiry = mockInquiries.find((i) => i.id === id)
      if (!inquiry) throw new AppError('Inquiry not found', 404, 'NOT_FOUND')
      res.json({ inquiry })
    }
  })
)

// Update inquiry status (admin only)
router.patch(
  '/:id/status',
  requireAuth,
  validate(statusUpdateSchema),
  asyncHandler(async (req, res) => {
    const { id } = req.params
    const { status } = req.body

    if (isSupabaseConfigured()) {
      const { data, error } = await supabase
        .from('inquiries')
        .update({ status, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()

      if (error) throw new AppError('Failed to update status', 400, 'DB_ERROR')

      res.json({ message: 'Status updated', inquiry: data })
    } else {
      const index = mockInquiries.findIndex((i) => i.id === id)
      if (index === -1) throw new AppError('Inquiry not found', 404, 'NOT_FOUND')

      mockInquiries[index] = {
        ...mockInquiries[index],
        status,
        updated_at: new Date().toISOString(),
      }

      res.json({ message: 'Status updated', inquiry: mockInquiries[index] })
    }
  })
)

// Delete inquiry (admin only)
router.delete(
  '/:id',
  requireAuth,
  asyncHandler(async (req, res) => {
    const { id } = req.params

    if (isSupabaseConfigured()) {
      const { error } = await supabase.from('inquiries').delete().eq('id', id)

      if (error) throw new AppError('Failed to delete inquiry', 400, 'DB_ERROR')
    } else {
      mockInquiries = mockInquiries.filter((i) => i.id !== id)
    }

    res.json({ message: 'Inquiry deleted' })
  })
)

export default router
