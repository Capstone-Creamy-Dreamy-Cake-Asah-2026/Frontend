import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { SkeletonOrderSummary } from '../components/LoadingSkeleton.jsx'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'
import { createMidtransPayment, fetchOrderByCode } from '../services/orderService.js'
import { getSummaryRows } from '../utils/orderStatus.js'

export default function Payment() {
  const { order, estimate } = useOrder()
  const navigate = useNavigate()
  const location = useLocation()
  const { id: paymentOrderId } = useParams()
  const [record, setRecord] = useState(() => location.state?.record || null)
  const [loadedCode, setLoadedCode] = useState('')
  const [paying, setPaying] = useState(false)
  const [payError, setPayError] = useState('')

  useEffect(() => {
    let isMounted = true
    const orderCode = location.state?.record?.id || order.id
    if (!orderCode) return

    fetchOrderByCode(orderCode)
      .then((data) => {
        if (isMounted && data) setRecord(data)
      })
      .catch(() => {})
      .finally(() => {
        if (isMounted) setLoadedCode(orderCode)
      })

    return () => {
      isMounted = false
    }
  }, [location.state, order.id])

  const total = record ? record.total : estimate
  const extra = record ? record.extra : 0
  const orderUuid = paymentOrderId || record?.uuid || order.uuid
  const orderCode = record?.id || order.id
  const loadingRecord = Boolean(orderCode) && loadedCode !== orderCode

  const handleMidtransPay = async () => {
    if (!orderUuid) {
      setPayError('ID transaksi pesanan tidak ditemukan. Kembali ke halaman pesanan lalu coba lagi.')
      return
    }

    setPaying(true)
    setPayError('')

    try {
      const paymentData = await createMidtransPayment(orderUuid)
      const { snapToken, redirectUrl } = paymentData || {}

      if (window.snap && snapToken) {
        window.snap.pay(snapToken, {
          onSuccess: () => {
            navigate(orderCode ? `/pesan/${encodeURIComponent(orderCode)}` : '/lacak')
          },
          onPending: () => {
            navigate(orderCode ? `/pesan/${encodeURIComponent(orderCode)}` : '/lacak')
          },
          onError: () => {
            setPayError('Pembayaran gagal diproses oleh Midtrans. Silakan coba lagi.')
            setPaying(false)
          },
          onClose: () => {
            setPaying(false)
          },
        })
        return
      }

      if (redirectUrl) {
        window.location.href = redirectUrl
        return
      }

      throw new Error('Token pembayaran Midtrans tidak diterima dari server.')
    } catch (err) {
      console.error('Gagal membuat transaksi pembayaran:', err)
      setPayError(err.response?.data?.message || err.message || 'Gagal memulai pembayaran Midtrans.')
      setPaying(false)
    }
  }

  return (
    <PageShell crumbs={[['Pesanan saya', '/lacak'], [`#${orderCode || record?.id || 'Pesanan'}`], ['Pembayaran']]} title="Selangkah lagi menuju kue impianmu">
      <div data-pop style={{ '--pop-delay': '70ms' }} className="mb-4 lg:hidden">
        <OrderSteps current={4} variant="mobile" />
      </div>
      {loadingRecord ? (
        <SkeletonOrderSummary />
      ) : (
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <div data-pop style={{ '--pop-delay': '90ms' }} className="rounded-2xl border border-primary bg-blush p-4">
            <h2 className="text-lg font-bold">Harga final telah dikonfirmasi admin</h2>
            <p>Klik tombol pembayaran di samping untuk memilih metode pembayaran melalui Midtrans.</p>
          </div>
          <OrderSummary
            totalLabel="TOTAL"
            total={total}
            extra={extra}
            orderIdOverride={record?.id || order.id}
            summaryRows={record ? getSummaryRows(record) : undefined}
          />
        </div>
        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '120ms' }} className="hidden lg:block"><OrderSteps current={4} /></div>
          <section data-pop style={{ '--pop-delay': '200ms' }} className="panel space-y-3">
            <div>
              <h2 className="font-bold text-accent">TOTAL PEMBAYARAN</h2>
              <p className="my-2 text-3xl font-extrabold">{rupiah(total)}</p>
              <p className="rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">
                Harga final sudah mencakup seluruh item kue, ongkos kirim, dan biaya tambahan desain.
              </p>
            </div>

            {payError && (
              <p role="alert" className="rounded-lg border border-accent bg-soft p-2.5 text-xs font-semibold text-accent">
                {payError}
              </p>
            )}

            <button
              type="button"
              disabled={paying}
              className="btn-primary w-full disabled:opacity-60"
              onClick={handleMidtransPay}
            >
              {paying ? 'Menyiapkan Pembayaran...' : 'Lanjutkan pembayaran'}
            </button>
          </section>
        </aside>
      </div>
      )}
    </PageShell>
  )
}