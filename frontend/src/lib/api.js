const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

class ApiError extends Error {
  constructor(message, status, data) {
    super(message)
    this.status = status
    this.data = data
  }
}

async function fetchApi(endpoint, options = {}) {
  const url = `${API_URL}${endpoint}`

  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new ApiError(
        data.message || 'Something went wrong',
        response.status,
        data
      )
    }

    return data
  } catch (error) {
    if (error instanceof ApiError) {
      throw error
    }
    throw new ApiError('Network error', 0, null)
  }
}

// Inquiries API
export const inquiriesApi = {
  submit: (data) =>
    fetchApi('/api/inquiries', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  getAll: (token) =>
    fetchApi('/api/inquiries', {
      headers: { Authorization: `Bearer ${token}` },
    }),

  getById: (id, token) =>
    fetchApi(`/api/inquiries/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }),

  updateStatus: (id, status, token) =>
    fetchApi(`/api/inquiries/${id}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    }),

  delete: (id, token) =>
    fetchApi(`/api/inquiries/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),
}

// Services API
export const servicesApi = {
  getAll: () => fetchApi('/api/services'),

  getBySlug: (slug) => fetchApi(`/api/services/${slug}`),

  create: (data, token) =>
    fetchApi('/api/services', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  update: (id, data, token) =>
    fetchApi(`/api/services/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  delete: (id, token) =>
    fetchApi(`/api/services/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),
}

// Gallery API
export const galleryApi = {
  getAll: (category) => {
    const params = category ? `?category=${category}` : ''
    return fetchApi(`/api/gallery${params}`)
  },

  upload: (formData, token) =>
    fetch(`${API_URL}/api/gallery`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }).then((res) => res.json()),

  update: (id, data, token) =>
    fetchApi(`/api/gallery/${id}`, {
      method: 'PUT',
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    }),

  delete: (id, token) =>
    fetchApi(`/api/gallery/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }),
}

// Stats API (for admin dashboard)
export const statsApi = {
  getDashboard: (token) =>
    fetchApi('/api/stats/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    }),
}

export { ApiError }
