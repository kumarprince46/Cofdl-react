import React from 'react'
import 'layouts/panel.css'

// Centered card used by every login / password screen.
// The .panel class scopes the panel CSS; auth-screen is the full-page backdrop.
const AuthShell = ({ title, subtitle, children, footer }) => (
  <div className="panel auth-screen">
    <div className="auth-card">
      <div className="auth-brand mb-3">COFDL<small>Center of Digital Language</small></div>
      <h1>{title}</h1>
      {subtitle && <p className="text-muted mb-3 small">{subtitle}</p>}
      {children}
      {footer && <div className="mt-3 pt-3 border-top small text-center">{footer}</div>}
    </div>
  </div>
)

export default AuthShell
