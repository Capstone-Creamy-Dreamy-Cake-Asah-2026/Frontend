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
      <Route path="pesanan/detail" element={<AdminDetailPesanan onNavigate={handleNavigate} />} />*/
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
    const elements = document.querySelectorAll('[data-reveal], [data-pop]')
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => {
        if (element.hasAttribute('data-pop')) element.classList.add('pop-reveal')
        element.classList.add('is-visible')
      })
      return undefined
    }

    elements.forEach((element) => {
      if (element.hasAttribute('data-pop')) element.classList.add('pop-reveal')
    })

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' })

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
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
          <Route path="/pesan/konfirmasi" element={<Confirmation />} />
          <Route path="/pesan/pembayaran" element={<Payment />} />
          <Route path="/lacak" element={<Track />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  )
}
