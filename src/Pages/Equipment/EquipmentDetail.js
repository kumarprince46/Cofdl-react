import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { publicApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { equipmentImage, placeholderImage, quotePath, specText } from 'utils/catalog'

// /equipment/:category/:slug — GET /v1/public/equipment/:slug
const EquipmentDetail = () => {
  const { slug } = useParams()
  const { data: item, loading, error, reload } = useAsync(() => publicApi.equipmentBySlug(slug), [slug])
  const [active, setActive] = useState(0)

  if (loading) return <main className="container py-5"><Spinner /></main>
  if (error) {
    return (
      <main className="container py-5">
        <ErrorState message={error} onRetry={reload} />
        <Link to="/equipment/all">Back to all equipment</Link>
      </main>
    )
  }

  const images = item.images?.length ? item.images : [placeholderImage(item.name, 900, 600)]
  const facts = [
    ['Manufacturer', item.manufacturer?.name],
    ['Model', item.model],
    ['Type', item.type],
    ['Condition', item.condition && item.condition[0].toUpperCase() + item.condition.slice(1)],
    ['Year', item.year],
    ['Available for rent', item.availableForRent ? 'Yes' : null],
    ['Price', item.priceOnRequest || !item.price ? 'On request' : `${item.currency} ${item.price.toLocaleString()}`]
  ].filter(([, v]) => v)

  return (
    <main className="container py-4 py-lg-5">
      <nav aria-label="Breadcrumb" className="small mb-3">
        <Link to="/">Home</Link> / <Link to="/equipment">Equipment</Link>
        {item.category && <> / <Link to={`/equipment/${item.category.slug}`}>{item.category.name}</Link></>} / {item.name}
      </nav>

      <div className="row g-4">
        <div className="col-lg-6">
          <img src={images[active] || equipmentImage(item)} alt={item.name} className="img-fluid rounded w-100" />
          {images.length > 1 && (
            <div className="d-flex gap-2 mt-2 flex-wrap">
              {images.map((src, i) => (
                <button key={src} type="button" className={`btn p-0 border ${i === active ? 'border-primary' : ''}`} onClick={() => setActive(i)}>
                  <img src={src} alt="" width="72" height="54" style={{ objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="col-lg-6">
          {item.manufacturer?.logo && <img src={item.manufacturer.logo} alt={item.manufacturer.name} height="32" className="mb-2" />}
          <h1 className="h2">{item.name}</h1>
          {item.shortDescription && <p className="lead">{item.shortDescription}</p>}
          <dl className="row mb-4">
            {facts.map(([k, v]) => (
              <React.Fragment key={k}>
                <dt className="col-sm-5">{k}</dt>
                <dd className="col-sm-7">{v}</dd>
              </React.Fragment>
            ))}
          </dl>
          <div className="d-flex flex-wrap gap-2">
            <Link to={quotePath(item)} className="btn-primary-custom">Request a Quote</Link>
            <Link to={`/equipment/compare?add=${item.slug}`} className="btn-secondary-custom">Compare</Link>
          </div>
        </div>
      </div>

      {item.specs?.length > 0 && (
        <section className="mt-5">
          <h2 className="h4">Specifications</h2>
          <table className="table table-striped">
            <tbody>
              {item.specs.map((s) => (
                <tr key={s.label}><th scope="row" style={{ width: '40%' }}>{s.label}</th><td>{specText(s)}</td></tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {item.description && (
        <section className="mt-4">
          <h2 className="h4">Description</h2>
          <p style={{ whiteSpace: 'pre-line' }}>{item.description}</p>
        </section>
      )}
    </main>
  )
}

export default EquipmentDetail
