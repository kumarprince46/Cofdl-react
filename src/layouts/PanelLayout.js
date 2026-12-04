import React, { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth, canAdmin } from 'context/AuthContext'
import { fullName } from 'utils/format'
import './panel.css'

// Shell for both panels: dark sidebar + top bar + page area.
// nav: [{ to, label, icon, end?, permission?, superOnly? }]
const PanelLayout = ({ audience, brand, nav, profilePath }) => {
  const auth = useAuth()
  const session = auth[audience]
  const user = session?.user
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  const visible = nav.filter((item) => {
    if (audience !== 'admin') return true
    if (item.superOnly) return user?.role === 'superAdmin'
    return !item.permission || canAdmin(user, item.permission)
  })

  const signOut = () => {
    auth.logout(audience)
    navigate(`/${audience}/login`, { replace: true })
  }

  const displayName = audience === 'admin' ? fullName(user) : user?.name
  const roleLabel = audience === 'admin' ? (user?.role === 'superAdmin' ? 'Super Admin' : user?.designation || 'Admin') : user?.company || 'Customer'

  return (
    <div className="panel">
      <aside className={`panel-sidebar${open ? ' open' : ''}`}>
        <div className="panel-brand">
          <span className="brand-mark">COFDL</span>
          <small>{brand}</small>
        </div>
        <nav className="panel-nav" aria-label={`${brand} navigation`}>
          {visible.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `panel-link${isActive ? ' active' : ''}`}>
              <span className="panel-link-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {open && <div className="panel-overlay" onClick={() => setOpen(false)} />}

      <div className="panel-main">
        <header className="panel-topbar">
          <button className="btn btn-light d-lg-none" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
            <span aria-hidden="true">&#9776;</span>
          </button>
          <div className="ms-auto d-flex align-items-center gap-3">
            <button className="user-chip" onClick={() => navigate(profilePath)} title="My profile">
              <span className="avatar">{(displayName || '?').charAt(0).toUpperCase()}</span>
              <span className="d-none d-sm-block text-start">
                <span className="d-block fw-semibold lh-1">{displayName}</span>
                <small className="text-muted">{roleLabel}</small>
              </span>
            </button>
            <button className="btn btn-outline-secondary btn-sm" onClick={signOut}>Log out</button>
          </div>
        </header>
        <main className="panel-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default PanelLayout
