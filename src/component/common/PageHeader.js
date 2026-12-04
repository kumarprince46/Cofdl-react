import React from 'react'

const PageHeader = ({ title, subtitle, actions }) => (
  <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-4">
    <div>
      <h1 className="page-title mb-1">{title}</h1>
      {subtitle && <p className="text-muted mb-0 small">{subtitle}</p>}
    </div>
    {actions && <div className="d-flex gap-2 flex-wrap">{actions}</div>}
  </div>
)

export default PageHeader
