import React from 'react'

export const Spinner = ({ label = 'Loading...' }) => (
  <div className="text-center py-5 text-muted" role="status">
    <div className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
    {label}
  </div>
)

export const ErrorState = ({ message, onRetry }) => (
  <div className="alert alert-danger d-flex align-items-center justify-content-between" role="alert">
    <span>{message}</span>
    {onRetry && <button className="btn btn-sm btn-outline-danger ms-3" onClick={onRetry}>Retry</button>}
  </div>
)

export const EmptyState = ({ children = 'Nothing here yet.' }) => (
  <div className="text-center text-muted py-5">{children}</div>
)
