import { z } from 'zod'

// Validation middleware factory
export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body)
    next()
  } catch (error) {
    next(error)
  }
}

// Inquiry validation schema
export const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  service_type: z.enum(['stay', 'event', 'tour', 'produce', 'general']),
  preferred_dates: z.string().optional(),
  guests: z.number().int().positive().optional().or(z.string().optional()),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
})

// Service validation schema
export const serviceSchema = z.object({
  title: z.string().min(2).max(100),
  slug: z.string().optional(),
  description: z.string().min(10).max(2000),
  features: z.array(z.string()).optional(),
  image_url: z.string().url().optional().or(z.literal('')),
  display_order: z.number().int().optional(),
  is_active: z.boolean().optional(),
})

// Gallery validation schema
export const gallerySchema = z.object({
  image_url: z.string().url(),
  alt_text: z.string().max(200).optional(),
  category: z.enum(['property', 'experience']),
  display_order: z.number().int().optional(),
})

// Status update schema
export const statusUpdateSchema = z.object({
  status: z.enum(['new', 'contacted', 'confirmed', 'closed']),
})
