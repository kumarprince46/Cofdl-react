import React from 'react'
import { humanize } from 'utils/format'

const TONES = {
  // enquiry
  new: 'warning', assigned: 'info', in_progress: 'primary', quoted: 'secondary', won: 'success', lost: 'danger', closed: 'dark',
  // quote
  draft: 'secondary', sent: 'primary', accepted: 'success', rejected: 'danger', expired: 'dark',
  // account / catalogue
  active: 'success', inactive: 'secondary',
  // priority
  low: 'secondary', medium: 'info', high: 'danger'
}

const StatusBadge = ({ value }) =>
  value ? <span className={`badge rounded-pill text-bg-${TONES[value] || 'secondary'}`}>{humanize(value)}</span> : null

export default StatusBadge
