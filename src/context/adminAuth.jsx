/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'

const STORAGE_KEY = 'creemy_admin_session'
const AdminAuthContext = createContext(null)

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : null
    } catch {
      return null
    }
  })

  const login = async ({ email, password }) => {
    // Sementara memakai validasi lokal; nanti tinggal ganti dengan axios.post('/api/admin/login')
    const validEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@gmail.com'
    const validPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'

    if (email.trim().toLowerCase() !== validEmail.toLowerCase() || password !== validPassword) {
      throw new Error('Email atau kata sandi admin tidak sesuai.')
    }

    const session = {
      email: validEmail,
      name: 'Tim Studio Creemy',
      token: 'local-admin-token',
      loggedInAt: new Date().toISOString(),
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    setAdmin(session)
    return session
  }

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY)
    setAdmin(null)
  }

  return (
    <AdminAuthContext.Provider value={{ admin, isAuthenticated: Boolean(admin), login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  )
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext)
  if (!ctx) throw new Error('useAdminAuth harus digunakan di dalam AdminAuthProvider')
  return ctx
}