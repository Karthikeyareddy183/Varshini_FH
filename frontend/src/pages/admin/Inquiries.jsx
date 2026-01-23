import { useState, useEffect } from 'react'
import { useAuth } from '@clerk/clerk-react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Filter,
  Eye,
  Trash2,
  X,
  Mail,
  Phone,
  Calendar,
  Users,
  MessageSquare,
} from 'lucide-react'
import toast from 'react-hot-toast'
import LoadingSpinner from '../../components/ui/LoadingSpinner'
import Button from '../../components/ui/Button'
import { inquiriesApi } from '../../lib/api'
import { INQUIRY_STATUSES, SERVICE_TYPES } from '../../lib/constants'

export default function Inquiries() {
  const { getToken } = useAuth()
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedInquiry, setSelectedInquiry] = useState(null)

  useEffect(() => {
    fetchInquiries()
  }, [])

  const fetchInquiries = async () => {
    try {
      const token = await getToken()
      const data = await inquiriesApi.getAll(token)
      setInquiries(data.inquiries || [])
    } catch (error) {
      toast.error('Failed to fetch inquiries')
      setInquiries([])
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      const token = await getToken()
      await inquiriesApi.updateStatus(id, status, token)
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      )
      if (selectedInquiry?.id === id) {
        setSelectedInquiry((prev) => ({ ...prev, status }))
      }
      toast.success('Status updated')
    } catch (error) {
      toast.error('Failed to update status')
    }
  }

  const deleteInquiry = async (id) => {
    if (!confirm('Are you sure you want to delete this inquiry?')) return

    try {
      const token = await getToken()
      await inquiriesApi.delete(id, token)
      setInquiries((prev) => prev.filter((inq) => inq.id !== id))
      setSelectedInquiry(null)
      toast.success('Inquiry deleted')
    } catch (error) {
      toast.error('Failed to delete inquiry')
    }
  }

  const filteredInquiries = inquiries.filter((inquiry) => {
    const matchesSearch =
      inquiry.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inquiry.email?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === 'all' || inquiry.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getServiceLabel = (value) =>
    SERVICE_TYPES.find((t) => t.value === value)?.label || value

  if (loading) {
    return <LoadingSpinner className="py-20" />
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="heading-2">Inquiries</h1>
        <p className="text-gray-600 mt-1">
          Manage and respond to customer inquiries
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              {INQUIRY_STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        {filteredInquiries.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No inquiries found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Name
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Service
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Date
                  </th>
                  <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">
                    Status
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredInquiries.map((inquiry) => (
                  <tr key={inquiry.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-900">
                          {inquiry.name}
                        </p>
                        <p className="text-sm text-gray-500">{inquiry.email}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {getServiceLabel(inquiry.service_type)}
                    </td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {new Date(inquiry.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={inquiry.status}
                        onChange={(e) =>
                          updateStatus(inquiry.id, e.target.value)
                        }
                        className={`text-xs font-medium px-3 py-1 rounded-full border-0 focus:ring-2 focus:ring-primary-500 ${
                          INQUIRY_STATUSES.find(
                            (s) => s.value === inquiry.status
                          )?.color || 'bg-gray-100'
                        }`}
                      >
                        {INQUIRY_STATUSES.map((status) => (
                          <option key={status.value} value={status.value}>
                            {status.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedInquiry(inquiry)}
                          className="p-2 text-gray-500 hover:text-primary-500 hover:bg-primary-50 rounded-lg transition-colors"
                          title="View details"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => deleteInquiry(inquiry.id)}
                          className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
            onClick={() => setSelectedInquiry(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="font-serif font-semibold text-xl">
                  Inquiry Details
                </h2>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Contact Info */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-500 font-semibold">
                          {selectedInquiry.name?.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{selectedInquiry.name}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-gray-600">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <a
                        href={`mailto:${selectedInquiry.email}`}
                        className="hover:text-primary-500"
                      >
                        {selectedInquiry.email}
                      </a>
                    </div>
                    {selectedInquiry.phone && (
                      <div className="flex items-center gap-3 text-gray-600">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <a
                          href={`tel:${selectedInquiry.phone}`}
                          className="hover:text-primary-500"
                        >
                          {selectedInquiry.phone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* Inquiry Details */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">
                    Inquiry Details
                  </h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Service</p>
                      <p className="font-medium">
                        {getServiceLabel(selectedInquiry.service_type)}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-500">Status</p>
                      <p className="font-medium capitalize">
                        {selectedInquiry.status}
                      </p>
                    </div>
                    {selectedInquiry.preferred_dates && (
                      <div>
                        <p className="text-gray-500">Preferred Dates</p>
                        <p className="font-medium">
                          {selectedInquiry.preferred_dates}
                        </p>
                      </div>
                    )}
                    {selectedInquiry.guests && (
                      <div>
                        <p className="text-gray-500">Guests</p>
                        <p className="font-medium">{selectedInquiry.guests}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Message</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700 whitespace-pre-wrap">
                      {selectedInquiry.message}
                    </p>
                  </div>
                </div>

                {/* Submitted Date */}
                <div className="text-sm text-gray-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Submitted on{' '}
                  {new Date(selectedInquiry.created_at).toLocaleString()}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 p-6 border-t bg-gray-50">
                <Button
                  href={`mailto:${selectedInquiry.email}`}
                  variant="primary"
                  icon={Mail}
                  className="flex-1"
                >
                  Reply via Email
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => deleteInquiry(selectedInquiry.id)}
                  icon={Trash2}
                  className="text-red-500 hover:bg-red-50"
                >
                  Delete
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
