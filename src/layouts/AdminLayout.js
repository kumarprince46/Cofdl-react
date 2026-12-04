import React from 'react'
import PanelLayout from './PanelLayout'

const icon = (d) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

export const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', end: true, icon: icon('M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10') },
  { to: '/admin/enquiries', label: 'Enquiries', permission: 'enquiries', icon: icon('M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z') },
  { to: '/admin/quotes', label: 'Quotes', permission: 'quotes', icon: icon('M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5') },
  { to: '/admin/customers', label: 'Customers', permission: 'customers', icon: icon('M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75') },
  { to: '/admin/equipment', label: 'Equipment', permission: 'equipment', icon: icon('M2 20h20M5 20V9l7-5 7 5v11M9 20v-6h6v6') },
  { to: '/admin/categories', label: 'Categories', permission: 'catalog', icon: icon('M4 6h16M4 12h16M4 18h10') },
  { to: '/admin/manufacturers', label: 'Manufacturers', permission: 'catalog', icon: icon('M3 21h18M5 21V7l7 4V7l7 4v10') },
  { to: '/admin/staff', label: 'Staff & roles', superOnly: true, icon: icon('M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z') }
]

const AdminLayout = () => <PanelLayout audience="admin" brand="Admin panel" nav={ADMIN_NAV} profilePath="/admin/profile" />

export default AdminLayout
