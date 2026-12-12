import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import { OrderHelpCard, OrderStatusBanner, OrderStatusCard } from '../components/OrderStatusPanels.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { SkeletonOrderSummary } from '../components/LoadingSkeleton.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import {
  cancelOrderByCode,
  createMidtransPayment,
  fetchOrderByCode,
} from '../services/orderService.js'
import {
  getOrderSteps,
  getSummaryRows,
  normalizeOrderId,
  statusDetails,
} from '../utils/orderStatus.js'

export default function Track() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [apiState, setApiState] = useState({ code: '', record: null })
  const [paying, setPaying] = useState(false)
  const [payError, setPayError] = useState('')
  const [canceling, setCanceling] = useState(false)
  const [cancelError, setCancelError] = useState('')
  const [confirmCancelOpen, setConfirmCancelOpen] = useState(false)
  const paymentInProgress = useRef(false)

  const normalizedId = normalizeOrderId(id ?? '')

  useEffect(() => {
    if (!normalizedId) return

    let isMounted = true

    async function loadTrackedOrder() {
      try {
        const fetched = await fetchOrderByCode(normalizedId)
        if (!isMounted) return
        setApiState({ code: normalizedId, record: fetched ?? null })
      } catch {
        if (isMounted) {
          setApiState({ code: normalizedId, record: null })
        }
      }
    }

    loadTrackedOrder()
    return () => {
      isMounted = false
    }
  }, [normalizedId])

  const loadingOrder = Boolean(normalizedId && apiState.code !== normalizedId)
  const record = apiState.code === normalizedId ? apiState.record : null

  const status = record ? statusDetails[record.status] : null
  const hasRecord = Boolean(record && status)

  const handleSubmit = (event) => {
    event.preventDefault()
    const rawId = new FormData(event.currentTarget).get('order-id')
    if (typeof rawId !== 'string') return

    const orderId = normalizeOrderId(rawId)
    if (orderId) navigate(`/lacak/${encodeURIComponent(orderId)}`)
  }

  const handlePay = async () => {
    if (!record?.uuid || paymentInProgress.current) return

    paymentInProgress.current = true
    setPaying(true)
    setPayError('')

    try {
      const paymentData = await createMidtransPayment(record.uuid)
      const { snapToken, redirectUrl } = paymentData || {}

      if (window.snap && snapToken) {
        window.snap.pay(snapToken, {
          onSuccess: () => navigate(`/pesan/${encodeURIComponent(record.id)}`),
          onPending: () => navigate(`/pesan/${encodeURIComponent(record.id)}`),
          onError: () => {
            setPayError('Pembayaran gagal diproses oleh Midtrans. Silakan coba lagi.')
            paymentInProgress.current = false
            setPaying(false)
          },
          onClose: () => {
            paymentInProgress.current = false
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
      paymentInProgress.current = false
      setPaying(false)
    }
  }

  const handleCancel = async () => {
    if (!record?.id || canceling) return

    setCanceling(true)
    setCancelError('')

    try {
      const canceled = await cancelOrderByCode(record.id)
      setApiState({
        code: normalizedId,
        record: {
          ...record,
          status: 'cancelled',
          backendStatus: 'cancelled',
          cancellationReason: canceled?.cancellation_reason || '',
        },
      })
      setConfirmCancelOpen(false)
    } catch (err) {
      console.error('Gagal membatalkan pesanan:', err)
      setCancelError(
        err.response?.data?.message || 'Gagal membatalkan pesanan. Silakan coba lagi.',
      )
    } finally {
      setCanceling(false)
    }
  }

  return (
    <PageShell
      crumbs={id ? [['Lacak Pesanan', '/lacak'], [id]] : [['Lacak Pesanan']]}
      title={status?.pageTitle ?? 'Lacak pesananmu'}
    >
      <div data-pop style={{ '--pop-delay': '70ms' }} className="mb-4 lg:hidden">
        <OrderSteps
          current={status?.step ?? 0}
          stepsOverride={hasRecord ? getOrderSteps(record, status.step) : undefined}
          variant="mobile"
        />
      </div>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <form
            data-pop
            style={{ '--pop-delay': '90ms' }}
            className="panel"
            onSubmit={handleSubmit}
          >
            <h2 className="title-panel">Lacak pesananmu</h2>
            <p className="my-2">
              Masukkan nomor pesanan yang kami kirim lewat email atau WhatsApp. Kamu tidak perlu login.
            </p>
            <label htmlFor="order-id" className="font-bold">Nomor pesanan</label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                key={id ?? 'new'}
                id="order-id"
                name="order-id"
                defaultValue={id ?? ''}
                placeholder="CDC-XXXX-XXX"
                required
                className="min-w-0 flex-1 rounded-full bg-surface px-5 py-3 outline-none focus:ring-2 focus:ring-accent"
              />
              <button type="submit" className="btn-primary sm:w-48">Lacak pesanan</button>
            </div>
          </form>

          {id && loadingOrder && (
            <SkeletonOrderSummary />
          )}

          {id && !loadingOrder && hasRecord && (
            <>
              <OrderStatusBanner record={record} status={status} />
              <OrderSummary
                totalLabel={record.status === 'waiting' ? 'ESTIMASI SEMENTARA' : 'TOTAL'}
                total={record.total}
                extra={record.extra}
                orderIdOverride={record.id}
                summaryRows={getSummaryRows(record)}
              />
            </>
          )}

          {id && !loadingOrder && !hasRecord && (
            <section
              data-pop
              style={{ '--pop-delay': '120ms' }}
              className="panel"
              role="status"
            >
              <h2 className="font-bold">Pesanan tidak ditemukan</h2>
              <p className="mt-1 text-sm text-accent">
                Kami tidak menemukan pesanan dengan ID #{normalizedId}. Periksa kembali ID pesananmu.
              </p>
            </section>
          )}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '120ms' }} className="hidden lg:block">
            <OrderSteps
              current={status?.step ?? 0}
              stepsOverride={hasRecord ? getOrderSteps(record, status.step) : undefined}
            />
          </div>

          {id && !loadingOrder && hasRecord && (
            <OrderStatusCard
              record={record}
              onPay={handlePay}
              onCancel={() => setConfirmCancelOpen(true)}
              paying={paying}
              canceling={canceling}
              payError={payError}
              cancelError={cancelError}
            />
          )}

          <OrderHelpCard />
        </aside>
      </div>
      <ConfirmDialog
        open={confirmCancelOpen}
        title="Batalkan pesanan?"
        description="Pesanan akan dibatalkan karena belum dikonfirmasi admin. Tindakan ini tidak dapat dibatalkan."
        confirmLabel="Ya, batalkan"
        busy={canceling}
        error={cancelError}
        onCancel={() => setConfirmCancelOpen(false)}
        onConfirm={handleCancel}
      />
    </PageShell>
  )
}