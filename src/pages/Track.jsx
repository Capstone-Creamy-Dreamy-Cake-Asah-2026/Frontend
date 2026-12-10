import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import { OrderHelpCard, OrderStatusBanner, OrderStatusCard } from '../components/OrderStatusPanels.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { demoTrackOrders } from '../data/trackOrders.js'
import { fetchOrderByCode } from '../services/orderService.js'
import {
  getCurrentOrderRecord,
  getOrderSteps,
  getSummaryRows,
  normalizeOrderId,
  resolveOrderRecord,
  statusDetails,
} from '../utils/orderStatus.js'

export default function Track() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { order, update, estimate, size, spongeExtra, flavourExtra } = useOrder()
  const [demoOverrides, setDemoOverrides] = useState({})
  const [apiState, setApiState] = useState({ code: '', record: null })

  const normalizedId = normalizeOrderId(id ?? '')
  const isDemoId = Boolean(normalizedId && demoTrackOrders[normalizedId])

  useEffect(() => {
    if (!normalizedId || isDemoId) return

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
  }, [normalizedId, isDemoId])

  const loadingOrder = Boolean(normalizedId && !isDemoId && apiState.code !== normalizedId)
  const apiRecord = !isDemoId && apiState.code === normalizedId ? apiState.record : null

  const currentOrder = getCurrentOrderRecord(order, estimate, size, spongeExtra, flavourExtra)
  const fallbackResolved = resolveOrderRecord(
    normalizedId,
    currentOrder,
    demoTrackOrders,
    demoOverrides[normalizedId],
  )

  const record = apiRecord ?? fallbackResolved.record
  const isContextOrder = !apiRecord && fallbackResolved.isContextOrder

  const status = record ? statusDetails[record.status] : null
  const hasRecord = Boolean(record && status)

  const handleSubmit = (event) => {
    event.preventDefault()
    const rawId = new FormData(event.currentTarget).get('order-id')
    if (typeof rawId !== 'string') return

    const orderId = normalizeOrderId(rawId)
    if (orderId) navigate(`/lacak/${encodeURIComponent(orderId)}`)
  }

  const handlePay = () => {
    if (apiRecord) {
      navigate(`/pembayaran/${encodeURIComponent(apiRecord.id)}`)
      return
    }
    if (isContextOrder) {
      update({ status: 'paid' })
      return
    }
    setDemoOverrides((prev) => ({
      ...prev,
      [normalizedId]: { ...prev[normalizedId], status: 'paid' },
    }))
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
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-accent">
              <span>Demo:</span>
              {[
                ['C-12345', 'menunggu konfirmasi'],
                ['C-WAITING-001', 'menunggu bayar'],
                ['C-PROCESS-001', 'diproses'],
                ['C-READY-001', 'siap'],
                ['C-SHIPPED-001', 'dikirim'],
                ['C-DONE-001', 'sudah diterima'],
              ].map(([demoId, label]) => (
                <Link
                  key={demoId}
                  to={`/lacak/${demoId}`}
                  className={`rounded-full border px-2.5 py-0.5 font-semibold transition-colors ${
                    normalizedId === demoId
                      ? 'border-primary bg-primary text-white'
                      : 'border-blush bg-soft text-primary hover:border-primary'
                  }`}
                >
                  {demoId} ({label})
                </Link>
              ))}
            </div>
          </form>

          {id && loadingOrder && (
            <section data-pop style={{ '--pop-delay': '120ms' }} className="panel" role="status">
              <p className="text-sm text-accent">Mencari data pesanan #{normalizedId}...</p>
            </section>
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
            <OrderStatusCard record={record} onPay={handlePay} />
          )}

          <OrderHelpCard />
        </aside>
      </div>
    </PageShell>
  )
}