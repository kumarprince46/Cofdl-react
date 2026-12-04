import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { adminApi, customerApi } from 'api/endpoints'
import { getErrorMessage } from 'api/apiClient'
import { Field } from 'component/common/Field'
import AuthShell from './AuthShell'

const ForgotPasswordPage = ({ audience }) => {
  const api = audience === 'admin' ? adminApi : customerApi
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await api.forgotPassword({ email: email.trim() })
      setSent(true)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell title="Forgot your password?" subtitle="Enter your email and we will send you a link to choose a new one." footer={<Link to={`/${audience}/login`}>Back to sign in</Link>}>
      {sent ? (
        <div className="alert alert-success small mb-0" role="status">
          If that email is registered, a reset link is on its way. It is valid for 1 hour.
        </div>
      ) : (
        <form onSubmit={submit} noValidate>
          {error && <div className="alert alert-danger py-2 small" role="alert">{error}</div>}
          <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
          <button className="btn btn-primary w-100" disabled={busy || !email}>{busy ? 'Sending...' : 'Send reset link'}</button>
        </form>
      )}
    </AuthShell>
  )
}

export default ForgotPasswordPage
