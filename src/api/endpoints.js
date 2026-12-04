import { http, toFormData } from './apiClient'

const resource = (base, { multipart = false } = {}) => {
  const body = (d) => (multipart ? toFormData(d) : d)
  return {
    list: (params) => http.get(base, params),
    options: () => http.get(`${base}/options`),
    get: (id) => http.get(`${base}/${id}`),
    create: (d) => http.post(base, body(d)),
    update: (id, d) => http.put(`${base}/${id}`, body(d)),
    remove: (id) => http.delete(`${base}/${id}`)
  }
}

/* ---------- Super Admin + Admin ---------- */
export const adminApi = {
  login: (d) => http.post('/admin/auth/login', d),
  forgotPassword: (d) => http.post('/admin/auth/forgot-password', d),
  resetPassword: (d) => http.post('/admin/auth/reset-password', d),
  profile: () => http.get('/admin/auth/profile'),
  updateProfile: (d) => http.put('/admin/auth/profile', d),
  changePassword: (d) => http.post('/admin/auth/change-password', d),
  dashboard: () => http.get('/admin/dashboard'),

  staff: {
    ...resource('/admin/staff'),
    setStatus: (id, status) => http.patch(`/admin/staff/${id}/status`, { status })
  },
  customers: {
    ...resource('/admin/customers'),
    setStatus: (id, status) => http.patch(`/admin/customers/${id}/status`, { status }),
    resendInvite: (id) => http.post(`/admin/customers/${id}/resend-invite`)
  },
  categories: resource('/admin/categories', { multipart: true }),
  manufacturers: resource('/admin/manufacturers', { multipart: true }),
  equipment: resource('/admin/equipment', { multipart: true }),
  enquiries: {
    list: (params) => http.get('/admin/enquiries', params),
    get: (id) => http.get(`/admin/enquiries/${id}`),
    update: (id, d) => http.patch(`/admin/enquiries/${id}`, d),
    assign: (id, assignedTo) => http.patch(`/admin/enquiries/${id}/assign`, { assignedTo }),
    addMessage: (id, d) => http.post(`/admin/enquiries/${id}/messages`, d),
    remove: (id) => http.delete(`/admin/enquiries/${id}`)
  },
  quotes: {
    ...resource('/admin/quotes'),
    send: (id) => http.post(`/admin/quotes/${id}/send`)
  }
}

/* ---------- Customer panel ---------- */
export const customerApi = {
  login: (d) => http.post('/customer/auth/login', d),
  forgotPassword: (d) => http.post('/customer/auth/forgot-password', d),
  resetPassword: (d) => http.post('/customer/auth/reset-password', d),
  profile: () => http.get('/customer/auth/profile'),
  updateProfile: (d) => http.put('/customer/auth/profile', d),
  changePassword: (d) => http.post('/customer/auth/change-password', d),
  dashboard: () => http.get('/customer/dashboard'),
  enquiries: {
    list: (params) => http.get('/customer/enquiries', params),
    get: (id) => http.get(`/customer/enquiries/${id}`),
    create: (d) => http.post('/customer/enquiries', d),
    reply: (id, message) => http.post(`/customer/enquiries/${id}/messages`, { message })
  },
  quotes: {
    list: (params) => http.get('/customer/quotes', params),
    get: (id) => http.get(`/customer/quotes/${id}`),
    respond: (id, d) => http.post(`/customer/quotes/${id}/respond`, d)
  }
}

/* ---------- Public website ---------- */
export const publicApi = {
  categories: () => http.get('/public/categories'),
  manufacturers: (params) => http.get('/public/manufacturers', params),
  equipment: (params) => http.get('/public/equipment', params),
  equipmentBySlug: (slug) => http.get(`/public/equipment/${slug}`),
  submitEnquiry: (d) => http.post('/public/enquiries', d)
}
