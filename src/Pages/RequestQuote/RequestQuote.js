import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { publicApi } from 'api/endpoints'
import { getErrorMessage } from 'api/apiClient'
import useAsync from 'hooks/useAsync'
import { ENQUIRY_PURPOSES, toOptions } from 'utils/constants'

// Public "Request a Quote" form. The first submission creates the customer's
// account and emails them a link to set a password and log in.
const RequestQuote = () => {
  const [sp] = useSearchParams()
  const { data: equipment } = useAsync(() => publicApi.equipment({ pageSize: 100 }), [])
  const [v, setV] = useState({
    name: '', email: '', phone: '', company: '', country: '', city: '',
    equipment: sp.get('equipment') || '', equipmentName: '', quantity: 1, purpose: 'buy',
    requiredBy: '', deliveryLocation: '', budget: '', message: ''
  })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (!v.equipment && !v.equipmentName.trim()) return setError('Choose an item or describe the equipment you need.')
    setBusy(true)
    try {
      const res = await publicApi.submitEnquiry({ ...v, equipment: v.equipment || null, quantity: Number(v.quantity) || 1, requiredBy: v.requiredBy || null })
      setDone(res)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <main className="section-padding section-light">
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="card-custom p-4 p-md-5 text-center">
            <h1 className="mb-3">Thank you!</h1>
            <p>Your request <strong>{done.enquiryNo}</strong> has been received. Our team will review it and send you a quote.</p>
            <p>We emailed <strong>{v.email}</strong> {done.isNewAccount ? 'a link to set your password, so you can log in and follow your enquiry and quote.' : 'with the details. Log in to your account to follow its progress.'}</p>
            <div className="d-flex gap-3 justify-content-center mt-3 flex-wrap">
              <Link to="/customer/login" className="btn-primary-custom">Customer login</Link>
              <Link to="/" className="btn-secondary-custom">Back to home</Link>
            </div>
          </div>
        </div>
      </main>
    )
  }

  const input = (label, key, props = {}) => (
    <div className={props.col || 'col-md-6'}>
      <label className="form-label fw-semibold small" htmlFor={`rq-${key}`}>{label}{props.required && <span className="text-danger"> *</span>}</label>
      <input id={`rq-${key}`} className="form-control" value={v[key]} onChange={set(key)} {...props} col={undefined} />
    </div>
  )

  return (
    <main className="section-padding-sm section-light">
      <div className="container" style={{ maxWidth: 820 }}>
        <div className="mb-4 text-center">
          <h1>Request a Quote</h1>
          <p>Tell us what you need. We create a free account for you so you can track your request and review the quote online.</p>
        </div>
        <form className="card-custom p-4" onSubmit={submit} noValidate>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}

          <h2 className="h5 mb-3">Your details</h2>
          <div className="row g-3 mb-4">
            {input('Full name', 'name', { required: true, autoComplete: 'name' })}
            {input('Email', 'email', { required: true, type: 'email', autoComplete: 'email' })}
            {input('Phone', 'phone', { required: true, type: 'tel', autoComplete: 'tel' })}
            {input('Company', 'company', { autoComplete: 'organization' })}
            {input('Country', 'country')}
            {input('City', 'city')}
          </div>

          <h2 className="h5 mb-3">Equipment</h2>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label fw-semibold small" htmlFor="rq-equipment">From our catalogue</label>
              <select id="rq-equipment" className="form-select" value={v.equipment} onChange={set('equipment')}>
                <option value="">Not listed / other</option>
                {(equipment?.docs || []).map((x) => <option key={x._id} value={x._id}>{x.name}</option>)}
              </select>
            </div>
            {input('Or describe it', 'equipmentName', { placeholder: 'e.g. 50 ton mobile crane', maxLength: 150 })}
            {input('Quantity', 'quantity', { type: 'number', min: 1, col: 'col-md-3' })}
            <div className="col-md-3">
              <label className="form-label fw-semibold small" htmlFor="rq-purpose">Purpose</label>
              <select id="rq-purpose" className="form-select" value={v.purpose} onChange={set('purpose')}>
                {toOptions(ENQUIRY_PURPOSES).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            {input('Needed by', 'requiredBy', { type: 'date', col: 'col-md-3' })}
            {input('Budget', 'budget', { placeholder: 'Optional', col: 'col-md-3' })}
            {input('Delivery location', 'deliveryLocation', { col: 'col-12' })}
            <div className="col-12">
              <label className="form-label fw-semibold small" htmlFor="rq-message">Message <span className="text-danger">*</span></label>
              <textarea id="rq-message" className="form-control" rows="5" value={v.message} onChange={set('message')} maxLength={3000} placeholder="Capacity, site conditions, timeline, anything that helps us quote accurately." />
            </div>
          </div>

          <button className="btn-primary-custom" disabled={busy || !v.name || !v.email || !v.phone || !v.message}>{busy ? 'Sending...' : 'Send request'}</button>
          <p className="small text-muted mt-3 mb-0">Already have an account? <Link to="/customer/login">Log in</Link></p>
        </form>
      </div>
    </main>
  )
}

export default RequestQuote
