import React from 'react'
import PanelLayout from './PanelLayout'

const icon = (d) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
)

const CUSTOMER_NAV = [
  { to: '/customer', label: 'Dashboard', end: true, icon: icon('M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10') },
  { to: '/customer/enquiries', label: 'My enquiries', icon: icon('M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z') },
  { to: '/customer/quotes', label: 'My quotes', icon: icon('M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M8 13h8M8 17h5') },
  { to: '/customer/profile', label: 'My profile', icon: icon('M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z') }
]

const CustomerLayout = () => <PanelLayout audience="customer" brand="Customer portal" nav={CUSTOMER_NAV} profilePath="/customer/profile" />

export default CustomerLayout
