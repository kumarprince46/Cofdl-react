import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { publicApi } from 'api/endpoints'
import { getErrorMessage } from 'api/apiClient'
import useAsync from 'hooks/useAsync'
import { Spinner } from 'component/common/Spinner'
import { equipmentImage, equipmentPath, quotePath, specText } from 'utils/catalog'

const MAX = 3

// /equipment/compare — pick up to three items and compare their specs side by side.
const CompareEquipment = () => {
  const [sp] = useSearchParams()
  const { data, loading } = useAsync(() => publicApi.equipment({ pageSize: 100, sortBy: 'name', sortType: 'asc' }), [])
  const [slugs, setSlugs] = useState([])
  const [items, setItems] = useState([])
  const [error, setError] = useState('')

  // /equipment/compare?add=slug (the "Compare" button on a detail page)
  useEffect(() => {
    const add = sp.get('add')
    if (add) setSlugs((s) => (s.includes(add) ? s : [...s, add].slice(0, MAX)))
  }, [sp])

  // Full records (with every spec) for the chosen slugs.
  useEffect(() => {
    let alive = true
    Promise.all(slugs.map((s) => publicApi.equipmentBySlug(s)))
      .then((res) => alive && (setItems(res), setError('')))
      .catch((e) => alive && setError(getErrorMessage(e)))
    return () => { alive = false }
  }, [slugs])

  const options = data?.docs || []
  const labels = [...new Set(items.flatMap((i) => (i.specs || []).map((s) => s.label)))]
  const specOf = (item, label) => {
    const s = (item.specs || []).find((x) => x.label === label)
    return s ? specText(s) : '—'
  }

  return (
    <main className="container py-4 py-lg-5">
      <h1>Compare Equipment</h1>
      <p className="text-muted">Choose up to {MAX} items to compare side by side.</p>

      {loading ? <Spinner /> : (
        <div className="row g-2 mb-4">
          {Array.from({ length: MAX }, (_, i) => (
            <div className="col-md-4" key={i}>
              <select
                className="form-select"
                aria-label={`Item ${i + 1}`}
                value={slugs[i] || ''}
                onChange={(e) => setSlugs((s) => {
                  const next = [...s]
                  if (e.target.value) next[i] = e.target.value
                  else next.splice(i, 1)
                  return [...new Set(next.filter(Boolean))]
                })}
              >
                <option value="">Select equipment…</option>
                {options.map((o) => (
                  <option key={o._id} value={o.slug} disabled={slugs.includes(o.slug) && slugs[i] !== o.slug}>{o.name}</option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {items.length > 0 && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <thead>
              <tr>
                <th style={{ width: '22%' }} />
                {items.map((i) => (
                  <th key={i._id} className="text-center">
                    <img src={equipmentImage(i)} alt="" className="img-fluid mb-2" style={{ maxHeight: 110 }} />
                    <div><Link to={equipmentPath(i)}>{i.name}</Link></div>
                    <Link to={quotePath(i)} className="btn btn-sm btn-outline-primary mt-2">Get a Quote</Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[['Manufacturer', (i) => i.manufacturer?.name], ['Type', (i) => i.type], ['Condition', (i) => i.condition]].map(([label, fn]) => (
                <tr key={label}><th scope="row">{label}</th>{items.map((i) => <td key={i._id} className="text-center">{fn(i) || '—'}</td>)}</tr>
              ))}
              {labels.map((label) => (
                <tr key={label}><th scope="row">{label}</th>{items.map((i) => <td key={i._id} className="text-center">{specOf(i, label)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default CompareEquipment
