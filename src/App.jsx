import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ChatWidget from './components/ChatWidget.jsx'
import Home from './pages/Home.jsx'
import Gallery from './pages/Gallery.jsx'
import WorkDetail from './pages/WorkDetail.jsx'
import ChooseCake from './pages/ChooseCake.jsx'
import OrderForm from './pages/OrderForm.jsx'
import Confirmation from './pages/Confirmation.jsx'
import Payment from './pages/Payment.jsx'
import Track from './pages/Track.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminPesanan from './pages/admin/AdminPesanan.jsx'
import AdminDetailPesanan from './pages/admin/AdminDetailPesanan.jsx'
import AdminPortofolio from './pages/admin/AdminPortofolio.jsx'
import AdminPengingat from './pages/admin/AdminPengingat.jsx'
import AdminMenu from './pages/admin/AdminMenu.jsx'
import { useIsDesktop } from './hooks/useMediaQuery.js'
import OrderReady from './pages/OrderReady.jsx'
import { useOrder } from './context/order.js'

function ConfirmationRedirect() {
  const { order } = useOrder()
  return <Navigate to={order.id ? `/pesan/${encodeURIComponent(order.id)}` : '/pesan'} replace />
}

function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash, key])
  return null
}

const adminPaths = {
  dashboard: '/admin',
  pesanan: '/admin/pesanan',
  'detail-pesanan': '/admin/pesanan/detail',
  galeri: '/admin/galeri',
  pengingat: '/admin/pengingat',
  menu: '/admin/menu',
}

function AdminApp() {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const isDesktop = useIsDesktop()

  const handleNavigate = (key) => {
    if (key === 'menu') {
      if (pathname === '/admin/menu') {
        navigate(state?.from || '/admin')
      } else {
        navigate('/admin/menu', { state: { from: pathname } })
      }
      return
    }
    const path = adminPaths[key]
    if (path) navigate(path)
  }

  const handleLogout = () => navigate('/')

  return (
    <Routes>
      <Route index element={<AdminDashboard onNavigate={handleNavigate} />} />
      <Route path="pesanan" element={<AdminPesanan onNavigate={handleNavigate} />} />
      <Route path="pesanan/detail" element={<AdminDetailPesanan onNavigate={handleNavigate} />} />
      <Route path="galeri" element={<AdminPortofolio onNavigate={handleNavigate} />} />
      <Route path="pengingat" element={<AdminPengingat onNavigate={handleNavigate} onLogout={handleLogout} />} />
      <Route
        path="menu"
        element={
          isDesktop
            ? <Navigate to={state?.from || '/admin'} replace />
            : <AdminMenu onNavigate={handleNavigate} onLogout={handleLogout} />
        }
      />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}

export default function App() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin')

useEffect(() => {
    const timers = []

    const revealElement = (element) => {
      if (element.hasAttribute('data-pop')) element.classList.add('pop-reveal')
      element.classList.add('is-visible')
    }

    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              revealElement(entry.target)
              observer.unobserve(entry.target)
            }
          })
        }, { threshold: 0.01 })
      : null

    const scanElements = () => {
      document.querySelectorAll('[data-reveal], [data-pop]').forEach((element) => {
        if (element.classList.contains('is-visible')) return

        if (element.hasAttribute('data-pop')) element.classList.add('pop-reveal')

        if (!observer) {
          revealElement(element)
          return
        }

        observer.observe(element)

        // Fallback pasti jalan meski StrictMode me-reset observer
        const timerId = window.setTimeout(() => {
          if (element.getBoundingClientRect().top < window.innerHeight + 100) {
            revealElement(element)
            observer.unobserve(element)
          }
        }, 200)
        timers.push(timerId)
      })
    }

    scanElements()

    const mutationObserver = new MutationObserver(() => scanElements())
    mutationObserver.observe(document.body, { childList: true, subtree: true })

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      observer?.disconnect()
      mutationObserver.disconnect()
    }
  }, [pathname])

  if (isAdminRoute) {
    return (
      <>
        <ScrollManager />
        <Routes>
          <Route path="/admin/*" element={<AdminApp />} />
        </Routes>
      </>
    )
  }

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <ScrollManager />
      <Header />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/galeri" element={<Gallery />} />
          <Route path="/galeri/:id" element={<WorkDetail />} />
          <Route path="/pesan" element={<ChooseCake />} />
          <Route path="/pesan/form" element={<OrderForm />} />
          <Route path="/pesan/konfirmasi" element={<ConfirmationRedirect />} />
          <Route path="/pembayaran" element={<Payment />} />
          <Route path="/pembayaran/:id" element={<Payment />} />
          <Route path="/pesan/siap" element={<OrderReady />} />
          <Route path="/pesan/:id" element={<Confirmation />} />
          <Route path="/lacak" element={<Track />} />
          <Route path="/lacak/:id" element={<Track />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
