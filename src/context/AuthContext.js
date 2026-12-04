import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SESSION_KEYS } from 'api/apiClient'
import { adminApi, customerApi } from 'api/endpoints'

const AuthContext = createContext(null)
const apis = { admin: adminApi, customer: customerApi }
const empty = { admin: null, customer: null }

export const AuthProvider = ({ children }) => {
  const [sessions, setSessions] = useState(empty)
  // True until any saved tokens have been checked against the server.
  const [loading, setLoading] = useState(
    () => !!(localStorage.getItem(SESSION_KEYS.admin) || localStorage.getItem(SESSION_KEYS.customer))
  )

  const clear = useCallback((audience) => {
    localStorage.removeItem(SESSION_KEYS[audience])
    setSessions((s) => ({ ...s, [audience]: null }))
  }, [])

  // On first load, validate saved tokens by fetching the profile.
  useEffect(() => {
    let alive = true
    const restore = async (audience) => {
      const token = localStorage.getItem(SESSION_KEYS[audience])
      if (!token) return
      try {
        const user = await apis[audience].profile()
        if (alive) setSessions((s) => ({ ...s, [audience]: { token, user } }))
      } catch {
        localStorage.removeItem(SESSION_KEYS[audience])
      }
    }
    Promise.all([restore('admin'), restore('customer')]).finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [])

  // The API client fires this when a token is rejected (expired, deactivated...).
  useEffect(() => {
    const onUnauthorized = (e) => clear(e.detail.audience)
    window.addEventListener('cofdl:unauthorized', onUnauthorized)
    return () => window.removeEventListener('cofdl:unauthorized', onUnauthorized)
  }, [clear])

  const login = useCallback(async (audience, credentials) => {
    const { token, user } = await apis[audience].login(credentials)
    localStorage.setItem(SESSION_KEYS[audience], token)
    setSessions((s) => ({ ...s, [audience]: { token, user } }))
    return user
  }, [])

  // After a password change the API issues a new token (the old one stops working).
  const setToken = useCallback((audience, token) => {
    localStorage.setItem(SESSION_KEYS[audience], token)
    setSessions((s) => (s[audience] ? { ...s, [audience]: { ...s[audience], token } } : s))
  }, [])

  const updateUser = useCallback((audience, user) => {
    setSessions((s) => (s[audience] ? { ...s, [audience]: { ...s[audience], user } } : s))
  }, [])

  const value = useMemo(
    () => ({
      loading,
      admin: sessions.admin,
      customer: sessions.customer,
      login,
      logout: clear,
      setToken,
      updateUser
    }),
    [loading, sessions, login, clear, setToken, updateUser]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}

// Permission check for the admin panel. The Super Admin can do everything.
export const canAdmin = (user, permission) =>
  !!user && (user.role === 'superAdmin' || (user.permissions || []).includes(permission))
