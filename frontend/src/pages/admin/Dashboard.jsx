import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@clerk/clerk-react'
import { motion } from 'framer-motion'
import {
  MessageSquare,
  Briefcase,
  Image,
  TrendingUp,
  Users,
  Calendar,
  ArrowRight,
} from 'lucide-react'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import { statsApi } from '../../lib/api'

const statCards = [
  {
    title: 'Total Inquiries',
    icon: MessageSquare,
    color: 'bg-blue-500',
    key: 'totalInquiries',
  },
  {
    title: 'New This Week',
    icon: TrendingUp,
    color: 'bg-green-500',
    key: 'newThisWeek',
  },
  {
    title: 'Pending Response',
    icon: Users,
    color: 'bg-yellow-500',
    key: 'pendingResponse',
  },
  {
    title: 'This Month',
    icon: Calendar,
    color: 'bg-purple-500',
    key: 'thisMonth',
  },
]

const quickLinks = [
  {
    title: 'View Inquiries',
    description: 'Manage and respond to customer inquiries',
    icon: MessageSquare,
    path: '/admin/inquiries',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Edit Services',
    description: 'Update service content and details',
    icon: Briefcase,
    path: '/admin/services',
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Manage Gallery',
    description: 'Add or remove gallery images',
    icon: Image,
    path: '/admin/gallery',
    color: 'bg-purple-50 text-purple-600',
  },
]

export default function Dashboard() {
  const { getToken } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [recentInquiries, setRecentInquiries] = useState([])

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = await getToken()
        const data = await statsApi.getDashboard(token)
        setStats(data.stats)
        setRecentInquiries(data.recentInquiries || [])
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
        // Set default values on error
        setStats({
          totalInquiries: 0,
          newThisWeek: 0,
          pendingResponse: 0,
          thisMonth: 0,
        })
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [getToken])

  if (loading) {
    return <LoadingSpinner className="py-20" />
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading-2">Dashboard</h1>
        <p className="text-gray-600 mt-1">
          Welcome back! Here's what's happening at Varshini Farm House.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center`}
              >
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {stats?.[card.key] || 0}
            </p>
            <p className="text-gray-500 text-sm mt-1">{card.title}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Links & Recent Inquiries */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Quick Links */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="font-serif font-semibold text-xl mb-6">Quick Actions</h2>
          <div className="space-y-4">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="flex items-center gap-4 p-4 rounded-lg border border-gray-100 hover:border-primary-200 hover:bg-primary-50/50 transition-all group"
              >
                <div
                  className={`w-12 h-12 ${link.color} rounded-lg flex items-center justify-center`}
                >
                  <link.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary-500 transition-colors">
                    {link.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{link.description}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Inquiries */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif font-semibold text-xl">Recent Inquiries</h2>
            <Link
              to="/admin/inquiries"
              className="text-primary-500 text-sm hover:underline"
            >
              View all
            </Link>
          </div>

          {recentInquiries.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No inquiries yet</p>
          ) : (
            <div className="space-y-4">
              {recentInquiries.slice(0, 5).map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-500 font-semibold">
                      {inquiry.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {inquiry.name}
                    </p>
                    <p className="text-gray-500 text-sm truncate">
                      {inquiry.service_type} • {inquiry.email}
                    </p>
                  </div>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      inquiry.status === 'new'
                        ? 'bg-blue-100 text-blue-800'
                        : inquiry.status === 'contacted'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {inquiry.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
