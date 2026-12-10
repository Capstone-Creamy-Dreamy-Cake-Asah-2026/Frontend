import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import logoObject from '../../assets/admin/logo-object.png'
import { useAdminAuth } from '../../context/adminAuth.jsx'

export default function AdminLogin() {
  const { isAuthenticated, login } = useAdminAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/admin'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={from} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login({ email, password })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Gagal masuk ke dashboard admin.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-surface px-4 py-8 text-primary sm:px-6">
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
        <div
          data-pop
          className="overflow-hidden rounded-3xl border border-blush bg-white p-6 shadow-xl sm:p-8"
        >
          <div className="flex flex-col items-center text-center">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-primary p-3 shadow-md">
              <img src={logoObject} alt="Logo Creamy Dreamy" className="h-full w-auto object-contain" />
            </div>
            <p className="mt-4 text-xs font-bold tracking-[0.16em] text-accent uppercase">
              Admin Studio
            </p>
            <h1 className="mt-1 font-display text-4xl leading-tight text-primary">
              Creamy Dreamy
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-accent sm:text-sm">
              Masuk untuk mengelola pesanan custom, konfirmasi harga, dan portofolio karya.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-5 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin-email" className="block text-xs font-bold text-primary">
                Email Studio
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@creamydreamy.id"
                className="mt-1.5 w-full rounded-2xl border border-primary/30 bg-soft px-4 py-3 text-sm text-primary outline-none transition focus:border-primary focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold text-primary">
                Kata Sandi
              </label>
              <div className="relative mt-1.5">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl border border-primary/30 bg-soft px-4 py-3 pr-16 text-sm text-primary outline-none transition focus:border-primary focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-xs font-bold text-accent hover:text-primary"
                >
                  {showPassword ? 'Tutup' : 'Lihat'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full cursor-pointer rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-primary-hover disabled:opacity-60"
            >
              {submitting ? 'Memverifikasi...' : 'Masuk ke Workspace'}
            </button>
          </form>

          <div className="mt-6 border-t border-blush pt-4 text-center">
            <Link to="/" className="text-xs font-semibold text-accent hover:text-primary hover:underline">
              ← Kembali ke halaman utama pelanggan
            </Link>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-accent">
        Creamy Dreamy Cake • Admin Workspace
      </p>
    </div>
  )
}