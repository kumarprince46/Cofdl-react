// Values that must match the API (backend/helpers/constant.js).

export const PERMISSIONS = [
  { value: 'enquiries', label: 'Enquiries', hint: 'View, assign and reply to enquiries' },
  { value: 'quotes', label: 'Quotes', hint: 'Create and send quotes' },
  { value: 'customers', label: 'Customers', hint: 'View and manage customer accounts' },
  { value: 'equipment', label: 'Equipment', hint: 'Add and edit equipment listings' },
  { value: 'catalog', label: 'Categories & manufacturers', hint: 'Manage categories and manufacturers' }
]

export const ENQUIRY_STATUSES = ['new', 'assigned', 'in_progress', 'quoted', 'won', 'lost', 'closed']
export const ENQUIRY_PRIORITIES = ['low', 'medium', 'high']
export const ENQUIRY_PURPOSES = ['buy', 'rent', 'lease', 'service']
export const QUOTE_STATUSES = ['draft', 'sent', 'accepted', 'rejected', 'expired']
export const EQUIPMENT_CONDITIONS = ['new', 'used', 'refurbished']
export const CURRENCIES = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'SAR']

export const toOptions = (values) => values.map((v) => ({ value: v, label: v.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) }))
