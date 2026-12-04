import React, { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from 'context/AuthContext'
import { getErrorMessage } from 'api/apiClient'
import { Field } from 'component/common/Field'
import { Spinner } from 'component/common/Spinner'
import AuthShell from './AuthShell'

const COPY = {
  admin: { title: 'Admin sign in', subtitle: 'For COFDL staff. Super Admins and support team.', home: '/admin' },
  customer: { title: 'Customer sign in', subtitle: 'Track your enquiries and review your quotes.', home: '/customer' }
}

const LoginPage = ({ audience }) => {
  const [sp] = useSearchParams()
  const copy = audience === 'admin' && sp.get('role') === 'super'
    ? { ...COPY.admin, title: 'Super Admin sign in', subtitle: 'Full access to staff, customers, catalogue and quotes.' }
    : COPY[audience]
  const auth = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (auth.loading) return <Spinner label="Checking your session..." />
  if (auth[audience]) return <Navigate to={copy.home} replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await auth.login(audience, { email: email.trim(), password })
      const from = location.state?.from
      navigate(from && from.startsWith(`/${audience}`) ? from : copy.home, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setBusy(false)
    }
  }

  return (
    <AuthShell
      title={copy.title}
      subtitle={copy.subtitle}
      footer={
        audience === 'customer' ? (
          <>New here? <Link to="/request-quote">Request a quote</Link> and we will create your account.</>
        ) : (
          <Link to="/">Back to website</Link>
        )
      }
    >
      <form onSubmit={submit} noValidate>
        {error && <div className="alert alert-danger py-2 small" role="alert">{error}</div>}
        <Field label="Email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus />
        <Field label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mb-2" />
        <div className="text-end mb-3 small"><Link to={`/${audience}/forgot-password`}>Forgot password?</Link></div>
        <button className="btn btn-primary w-100" disabled={busy || !email || !password}>{busy ? 'Signing in...' : 'Sign in'}</button>
      </form>
    </AuthShell>
  )
}

export default LoginPage
