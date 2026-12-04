import axios from 'axios'

export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/v1'

// Admin (Super Admin + Admin) and customer sessions are kept separately, so the
// same browser can be logged in to both without them touching each other.
export const SESSION_KEYS = {
  admin: 'cofdl_admin_token',
  customer: 'cofdl_customer_token'
}

export const audienceOf = (url = '') => {
  if (url.startsWith('/admin')) return 'admin'
  if (url.startsWith('/customer')) return 'customer'
  return null
}

const client = axios.create({ baseURL: API_URL, timeout: 30000 })

// Attach the right token: /admin/* gets the admin token, /customer/* the customer token.
client.interceptors.request.use((config) => {
  const audience = audienceOf(config.url)
  const token = audience && localStorage.getItem(SESSION_KEYS[audience])
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// A 401 on a request that carried a token means the session ended (expired,
// account deactivated, password changed). Tell the app so it can sign out.
client.interceptors.response.use(
  (res) => res,
  (error) => {
    const audience = audienceOf(error.config?.url)
    const hadToken = !!error.config?.headers?.Authorization
    if (error.response?.status === 401 && audience && hadToken) {
      window.dispatchEvent(new CustomEvent('cofdl:unauthorized', { detail: { audience } }))
    }
    return Promise.reject(error)
  }
)

export const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  (error?.code === 'ERR_NETWORK' ? 'Cannot reach the server. Check your connection.' : null) ||
  error?.message ||
  'Something went wrong'

// Every call resolves to the API's `results` field.
const call = async (method, url, { params, data } = {}) => {
  const res = await client.request({ method, url, params, data })
  return res.data.results
}

export const http = {
  get: (url, params) => call('get', url, { params }),
  post: (url, data) => call('post', url, { data }),
  put: (url, data) => call('put', url, { data }),
  patch: (url, data) => call('patch', url, { data }),
  delete: (url) => call('delete', url)
}

// Turn a plain object into multipart form data (for forms with file uploads).
// Arrays of File objects become repeated fields; other arrays/objects become JSON.
export const toFormData = (values) => {
  const form = new FormData()
  Object.entries(values).forEach(([key, value]) => {
    if (value === undefined || value === null) return
    if (value instanceof File) form.append(key, value)
    else if (Array.isArray(value) && value.length && value.every((v) => v instanceof File)) {
      value.forEach((file) => form.append(key, file))
    } else if (typeof value === 'object') form.append(key, JSON.stringify(value))
    else form.append(key, String(value))
  })
  return form
}

export default client
