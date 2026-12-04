import React, { useEffect, useState } from 'react'

// filters: [{ name, label, options: [{ value, label }] }]
// onChange(patch) is called with e.g. { keyword: 'crane' } or { status: 'new' }
const FilterBar = ({ onChange, filters = [], placeholder = 'Search...', values = {} }) => {
  const [keyword, setKeyword] = useState(values.keyword || '')

  // Wait for a pause in typing before searching.
  useEffect(() => {
    const t = setTimeout(() => keyword !== (values.keyword || '') && onChange({ keyword }), 400)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyword])

  return (
    <div className="d-flex flex-wrap gap-2 mb-3">
      <input
        type="search"
        className="form-control filter-search"
        placeholder={placeholder}
        aria-label="Search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      {filters.map((f) => (
        <select key={f.name} className="form-select filter-select" aria-label={f.label} value={values[f.name] || ''} onChange={(e) => onChange({ [f.name]: e.target.value })}>
          <option value="">{f.label}</option>
          {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      ))}
    </div>
  )
}

export default FilterBar
