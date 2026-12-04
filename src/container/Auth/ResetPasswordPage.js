import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { adminApi, customerApi } from 'api/endpoints'
import { getErrorMessage } from 'api/apiClient'
import { successToast } from 'utils/toastMessage'
import { Field } from 'component/common/Field'
import AuthShell from './AuthShell'

// mode "set"   = first password, from the invite email (customers)
// mode "reset" = forgotten password
const ResetPasswordPage = ({ audience, mode = 'reset' }) => {
  const api = audience === 'admin' ? adminApi : customerApi
  const [params] = useSearchParams()
  const token = params.get('token')
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const title = mode === 'set' ? 'Set your password' : 'Choose a new password'

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirm) return setError('Passwords do not match')
    setBusy(true)
    try {
      await api.resetPassword({ token, password })
      successToast('Password saved. You can sign in now.')
      navigate(`/${audience}/login`, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setBusy(false)
    }
  }

  if (!token) {
    return (
      <AuthShell title="Link not valid" footer={<Link to={`/${audience}/forgot-password`}>Request a new link</Link>}>
        <div className="alert alert-warning small mb-0">This link is missing its token. Open the link from your email again.</div>
      </AuthShell>
    )
  }

  return (
    <AuthShell title={title} subtitle="At least 8 characters, with a letter and a number." footer={<Link to={`/${audience}/forgot-password`}>Link expired? Get a new one</Link>}>
      <form onSubmit={submit} noValidate>
        {error && <div className="alert alert-danger py-2 small" role="alert">{error}</div>}
        <Field label="New password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} required autoFocus />
        <Field label="Confirm password" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        <button className="btn btn-primary w-100" disabled={busy || !password || !confirm}>{busy ? 'Saving...' : 'Save password'}</button>
      </form>
    </AuthShell>
  )
}

export default ResetPasswordPage
