import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { publicApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import { Spinner, ErrorState, EmptyState } from 'component/common/Spinner'
import { placeholderImage } from 'utils/catalog'

// Manufacturers from GET /v1/public/manufacturers.
//   top:      only top brands
//   grouped:  directory style, A-Z sections
//   searchable: show a search box
const ManufacturerGrid = ({ title, intro, top = false, grouped = false, searchable = true }) => {
  const [keyword, setKeyword] = useState('')
  const [applied, setApplied] = useState('')
  const { data, loading, error, reload } = useAsync(
    () => publicApi.manufacturers({ top: top ? 'true' : undefined, keyword: applied.trim() || undefined }),
    [top, applied]
  )
  const list = data || []

  const card = (m) => (
    <div className="col-6 col-md-4 col-lg-3" key={m._id}>
      <Link to={`/equipment/all?keyword=${encodeURIComponent(m.name)}`} className="card-custom d-block text-center p-3 h-100 text-decoration-none">
        <img src={m.logo || placeholderImage(m.name, 240, 100)} alt={m.name} className="img-fluid mb-2" style={{ maxHeight: 60, objectFit: 'contain' }} />
        <h2 className="h6 mb-0">{m.name}</h2>
        {m.country && <small className="text-muted">{m.country}</small>}
      </Link>
    </div>
  )

  const groups = grouped
    ? list.reduce((acc, m) => {
        const k = /[a-z]/i.test(m.name[0]) ? m.name[0].toUpperCase() : '#'
        ;(acc[k] = acc[k] || []).push(m)
        return acc
      }, {})
    : null

  return (
    <main className="container py-4 py-lg-5">
      <h1 className="mb-2">{title}</h1>
      {intro && <p className="text-muted">{intro}</p>}

      {searchable && (
        <form className="d-flex gap-2 my-3" role="search" onSubmit={(e) => { e.preventDefault(); setApplied(keyword) }}>
          <input type="search" className="form-control" placeholder="Search manufacturers by name or country" value={keyword} onChange={(e) => setKeyword(e.target.value)} />
          <button className="btn-primary-custom" type="submit">Search</button>
        </form>
      )}

      {error ? <ErrorState message={error} onRetry={reload} /> : loading ? <Spinner /> : !list.length ? (
        <EmptyState>No manufacturers found.</EmptyState>
      ) : groups ? (
        Object.keys(groups).sort().map((k) => (
          <section key={k} className="mb-4">
            <h2 className="h5 border-bottom pb-1">{k}</h2>
            <div className="row g-3">{groups[k].map(card)}</div>
          </section>
        ))
      ) : (
        <div className="row g-3">{list.map(card)}</div>
      )}
    </main>
  )
}

export default ManufacturerGrid
