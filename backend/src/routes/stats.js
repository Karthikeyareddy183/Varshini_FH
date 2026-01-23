import { Router } from 'express'
import { supabase, isSupabaseConfigured } from '../config/supabase.js'
import { requireAuth } from '../middleware/auth.js'
import { asyncHandler } from '../middleware/errorHandler.js'

const router = Router()

// Get dashboard stats (admin only)
router.get(
  '/dashboard',
  requireAuth,
  asyncHandler(async (req, res) => {
    if (isSupabaseConfigured()) {
      // Get total inquiries
      const { count: totalInquiries } = await supabase
        .from('inquiries')
        .select('*', { count: 'exact', head: true })

      // Get new inquiries this week
      const weekAgo = new Date()
      weekAgo.setDate(weekAgo.getDate() - 7)
      const { count: newThisWeek } = await supabase
        .from('inquiries')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', weekAgo.toISOString())

      // Get pending inquiries
      const { count: pendingResponse } = await supabase
        .from('inquiries')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'new')

      // Get inquiries this month
      const monthAgo = new Date()
      monthAgo.setMonth(monthAgo.getMonth() - 1)
      const { count: thisMonth } = await supabase
        .from('inquiries')
        .select('*', { count: 'exact', head: true })
        .gte('created_at', monthAgo.toISOString())

      // Get recent inquiries
      const { data: recentInquiries } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(5)

      res.json({
        stats: {
          totalInquiries: totalInquiries || 0,
          newThisWeek: newThisWeek || 0,
          pendingResponse: pendingResponse || 0,
          thisMonth: thisMonth || 0,
        },
        recentInquiries: recentInquiries || [],
      })
    } else {
      // Mock stats
      res.json({
        stats: {
          totalInquiries: 24,
          newThisWeek: 8,
          pendingResponse: 5,
          thisMonth: 15,
        },
        recentInquiries: [
          {
            id: '1',
            name: 'Priya Sharma',
            email: 'priya@example.com',
            service_type: 'stay',
            status: 'new',
            created_at: new Date().toISOString(),
          },
          {
            id: '2',
            name: 'Rahul Mehta',
            email: 'rahul@example.com',
            service_type: 'event',
            status: 'contacted',
            created_at: new Date(Date.now() - 86400000).toISOString(),
          },
          {
            id: '3',
            name: 'Anita Reddy',
            email: 'anita@example.com',
            service_type: 'tour',
            status: 'confirmed',
            created_at: new Date(Date.now() - 172800000).toISOString(),
          },
        ],
      })
    }
  })
)

export default router
