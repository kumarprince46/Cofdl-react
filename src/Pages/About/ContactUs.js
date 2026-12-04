import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiMail, FiPhone, FiMapPin, FiClock } from 'react-icons/fi'
import { publicApi } from 'api/endpoints'
import { getErrorMessage } from 'api/apiClient'

// Company details shown beside the form. Fill these in; empty ones are hidden.
const CONTACT_INFO = {
  email: '',
  phone: '',
  address: '',
  hours: ''
}

const TOPICS = ['General question', 'Sales & quotes', 'Support', 'Partnership', 'List my company']

// The backend has no separate "contact" endpoint, so a message is sent as a public
// enquiry (POST /v1/public/enquiries) and shows up in the admin Enquiries list.
const ContactUs = () => {
  const [v, setV] = useState({ name: '', email: '', phone: '', company: '', topic: TOPICS[0], message: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null)

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const res = await publicApi.submitEnquiry({
        name: v.name,
        email: v.email,
        phone: v.phone,
        company: v.company,
        equipmentName: `Contact: ${v.topic}`,
        purpose: 'service',
        quantity: 1,
        message: v.message
      })
      setDone(res)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  const info = [
    [FiMail, 'Email', CONTACT_INFO.email, CONTACT_INFO.email && `mailto:${CONTACT_INFO.email}`],
    [FiPhone, 'Phone', CONTACT_INFO.phone, CONTACT_INFO.phone && `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`],
    [FiMapPin, 'Address', CONTACT_INFO.address],
    [FiClock, 'Hours', CONTACT_INFO.hours]
  ].filter(([, , value]) => value)

  if (done) {
    return (
      <main className="section-padding section-light">
        <div className="container" style={{ maxWidth: 640 }}>
          <div className="card-custom p-4 p-md-5 text-center">
            <h1 className="mb-3">Message sent</h1>
            <p>Thanks, {v.name.split(' ')[0]}. We received your message (<strong>{done.enquiryNo}</strong>) and will reply to <strong>{v.email}</strong>.</p>
            <Link to="/" className="btn-primary-custom mt-2">Back to home</Link>
          </div>
        </div>
      </main>
    )
  }

  const input = (label, key, props = {}) => (
    <div className="col-md-6">
      <label className="form-label fw-semibold small" htmlFor={`cu-${key}`}>{label}{props.required && <span className="text-danger"> *</span>}</label>
      <input id={`cu-${key}`} className="form-control" value={v[key]} onChange={set(key)} {...props} />
    </div>
  )

  return (
    <main className="section-padding-sm section-light">
      <div className="container">
        <div className="mb-4 text-center">
          <h1>Contact Us</h1>
          <p className="text-muted mb-0">Questions about equipment, quotes or partnering with COFDL? Send us a message.</p>
        </div>

        <div className="row g-4 justify-content-center">
          {info.length > 0 && (
            <div className="col-lg-4">
              <div className="card-custom p-4 h-100">
                <h2 className="h5 mb-3">Get in touch</h2>
                <ul className="list-unstyled mb-0">
                  {info.map(([Icon, label, value, href]) => (
                    <li key={label} className="d-flex gap-3 mb-3">
                      <Icon aria-hidden="true" className="mt-1 flex-shrink-0" />
                      <div>
                        <div className="small text-muted">{label}</div>
                        {href ? <a href={href}>{value}</a> : <span style={{ whiteSpace: 'pre-line' }}>{value}</span>}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className={info.length ? 'col-lg-8' : 'col-lg-8 col-xl-7'}>
            <form className="card-custom p-4" onSubmit={submit} noValidate>
              {error && <div className="alert alert-danger" role="alert">{error}</div>}
              <div className="row g-3">
                {input('Full name', 'name', { required: true, autoComplete: 'name' })}
                {input('Email', 'email', { required: true, type: 'email', autoComplete: 'email' })}
                {input('Phone', 'phone', { required: true, type: 'tel', autoComplete: 'tel' })}
                {input('Company', 'company', { autoComplete: 'organization' })}
                <div className="col-12">
                  <label className="form-label fw-semibold small" htmlFor="cu-topic">Topic</label>
                  <select id="cu-topic" className="form-select" value={v.topic} onChange={set('topic')}>
                    {TOPICS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label fw-semibold small" htmlFor="cu-message">Message <span className="text-danger">*</span></label>
                  <textarea id="cu-message" className="form-control" rows="6" maxLength={3000} value={v.message} onChange={set('message')} placeholder="How can we help?" />
                </div>
                <div className="col-12">
                  <button className="btn-primary-custom" disabled={busy || !v.name || !v.email || !v.phone || !v.message}>{busy ? 'Sending...' : 'Send message'}</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  )
}

export default ContactUs
