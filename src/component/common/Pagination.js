import React from 'react'

const Pagination = ({ page, totalPages, totalDocs, pageSize, onChange }) => {
  if (!totalDocs) return null
  const from = (page - 1) * pageSize + 1
  const to = Math.min(page * pageSize, totalDocs)
  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 py-2 border-top">
      <small className="text-muted">Showing {from}-{to} of {totalDocs}</small>
      {totalPages > 1 && (
        <div className="btn-group btn-group-sm">
          <button className="btn btn-outline-secondary" disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</button>
          <button className="btn btn-outline-secondary disabled">{page} / {totalPages}</button>
          <button className="btn btn-outline-secondary" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>Next</button>
        </div>
      )}
    </div>
  )
}

export default Pagination
