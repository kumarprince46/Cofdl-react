import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth, canAdmin } from 'context/AuthContext'
import { Spinner } from 'component/common/Spinner'

// <Route element={<RequireAuth audience="admin" />}> ... </Route>
// `permission` limits a route to admins who were granted that module.
// `superOnly` limits it to the Super Admin.
const RequireAuth = ({ audience, permission, superOnly }) => {
  const auth = useAuth()
  const location = useLocation()

  if (auth.loading) return <Spinner label="Checking your session..." />

  const session = auth[audience]
  if (!session) return <Navigate to={`/${audience}/login`} replace state={{ from: location.pathname + location.search }} />

  if (audience === 'admin') {
    const allowed = superOnly ? session.user.role === 'superAdmin' : !permission || canAdmin(session.user, permission)
    if (!allowed) return <Navigate to="/admin" replace state={{ denied: true }} />
  }
  return <Outlet />
}

export default RequireAuth
