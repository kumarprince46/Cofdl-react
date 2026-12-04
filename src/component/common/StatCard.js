import React from 'react'
import { Link } from 'react-router-dom'

const StatCard = ({ label, value, icon, to, tone = 'primary' }) => {
  const body = (
    <div className="card panel-card stat-card h-100">
      <div className="card-body d-flex align-items-center gap-3">
        <span className={`stat-icon tone-${tone}`}>{icon}</span>
        <div>
          <div className="stat-value">{value ?? '-'}</div>
          <div className="stat-label">{label}</div>
        </div>
      </div>
    </div>
  )
  return to ? <Link to={to} className="text-decoration-none d-block h-100">{body}</Link> : body
}

export default StatCard
