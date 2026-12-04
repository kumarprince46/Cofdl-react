export const formatMoney = (amount, currency = 'USD') => {
  if (amount === null || amount === undefined || amount === '') return '-'
  try {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount)
  } catch {
    return `${currency} ${Number(amount).toFixed(2)}`
  }
}

export const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '-'

export const formatDateTime = (value) =>
  value
    ? new Date(value).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '-'

// "in_progress" -> "In progress"
export const humanize = (value = '') => {
  const s = String(value).replace(/_/g, ' ')
  return s.charAt(0).toUpperCase() + s.slice(1)
}

// <input type="date"> wants yyyy-mm-dd
export const toDateInput = (value) => (value ? new Date(value).toISOString().slice(0, 10) : '')
export const todayInput = () => new Date().toISOString().slice(0, 10)
export const plusDaysInput = (days) => new Date(Date.now() + days * 864e5).toISOString().slice(0, 10)

export const fullName = (p) => (p ? [p.firstName, p.lastName].filter(Boolean).join(' ') : '')
