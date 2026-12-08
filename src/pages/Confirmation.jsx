import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import { OrderHelpCard, OrderStatusBanner, OrderStatusCard } from '../components/OrderStatusPanels.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { demoTrackOrders } from '../data/trackOrders.js'
import { fetchOrderByCode } from '../services/orderService.js'
import {
  EXTRA,
  getCurrentOrderRecord,
  getOrderSteps,
  getSummaryRows,
  normalizeOrderId,
  resolveOrderRecord,
  statusDetails,
} from '../utils/orderStatus.js'

export default function Confirmation() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { order, update, estimate, size, spongeExtra, flavourExtra } = useOrder()
  const [apiState, setApiState] = useState({ code: '', record: null })
  const [searchParams] = useSearchParams()

  const isMidtransSettled =
    searchParams.get('transaction_status') === 'settlement' ||
    searchParams.get('transaction_status') === 'capture'

  const normalizedId = normalizeOrderId(id ?? order.id ?? '')

  useEffect(() => {
    if (!normalizedId) return

    let isMounted = true

    async function loadOrder() {
      try {
        const fetched = await fetchOrderByCode(normalizedId)
        if (!isMounted) return
        setApiState({ code: normalizedId, record: fetched ?? null })
        if (fetched && order.id && normalizeOrderId(order.id) === normalizedId) {
          update({ status: fetched.status, uuid: fetched.uuid })
        }
      } catch {
        if (isMounted) {
          setApiState({ code: normalizedId, record: null })
        }
      }
    }

    loadOrder()
    return () => {
      isMounted = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedId])

  const loadingOrder = Boolean(normalizedId) && apiState.code !== normalizedId
  const apiRecord = apiState.code === normalizedId ? apiState.record : null

  const currentOrder = getCurrentOrderRecord(order, estimate, size, spongeExtra, flavourExtra)
  const fallbackResolved = resolveOrderRecord(normalizedId, currentOrder, demoTrackOrders, null)
  const baseRecord = apiRecord ?? fallbackResolved.record
  const record =
    baseRecord && isMidtransSettled
      ? { ...baseRecord, status: 'paid', paymentStatus: 'Lunas' }
      : baseRecord

  const status = record ? statusDetails[record.status] : null
  const hasRecord = Boolean(record && status)

  const handlePay = () => {
    if (record?.uuid) {
      update({ id: record.id, uuid: record.uuid, status: record.status })
    }
    navigate('/pembayaran')
  }

  if (loadingOrder && !hasRecord) {
    return (
      <PageShell
        crumbs={[['Pesanan saya', '/lacak'], [normalizedId ? `#${normalizedId}` : 'Memuat']]}
        title="Memuat Detail Pesanan..."
      >
        <section className="panel animate-pulse space-y-3">
          <div className="h-6 w-1/3 rounded bg-soft" />
          <div className="h-4 w-2/3 rounded bg-soft" />
        </section>
      </PageShell>
    )
  }

  if (!hasRecord) {
    return (
      <PageShell
        crumbs={[['Pesanan saya', '/lacak'], [normalizedId ? `#${normalizedId}` : 'Custom Kue']]}
        title="Pesanan tidak ditemukan"
      >
        <section data-pop style={{ '--pop-delay': '90ms' }} className="panel space-y-4" role="status">
          <div>
            <h2 className="text-lg font-bold">ID Pesanan tidak ditemukan</h2>
            <p className="mt-1 text-sm text-accent">
              {normalizedId
                ? `Kami tidak menemukan pesanan dengan ID #${normalizedId}. Periksa kembali ID pesananmu.`
                : 'Belum ada pesanan aktif. Buat pesanan baru atau lacak pesanan dengan ID yang sudah kamu simpan.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/lacak" className="btn-primary">Lacak Pesanan</Link>
            <Link to="/pesan" className="btn-secondary">Buat Pesanan Baru</Link>
          </div>
        </section>
      </PageShell>
    )
  }

  const totalLabel = record.status === 'waiting' ? 'ESTIMASI SEMENTARA' : 'TOTAL PEMBAYARAN'
  const saveIdNotice = (
    <div
      data-pop
      style={{ '--pop-delay': '170ms' }}
      role="note"
      className="flex items-start gap-2.5 rounded-xl border border-accent/40 border-l-4 border-l-accent bg-white px-4 py-2.5 text-xs leading-relaxed font-medium text-primary sm:items-center"
    >
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent sm:mt-0">
        <path
          fillRule="evenodd"
          d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-7-4a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM9 9a.75.75 0 0 0 0 1.5h.253a.25.25 0 0 1 .244.304l-.459 2.066A1.75 1.75 0 0 0 10.747 15H11a.75.75 0 0 0 0-1.5h-.253a.25.25 0 0 1-.244-.304l.459-2.066A1.75 1.75 0 0 0 9.253 9H9Z"
          clipRule="evenodd"
        />
      </svg>
      <p className="min-w-0">
        Simpan ID <b>#{record.id}</b> untuk melacak pesanan di{' '}
        <Link to={`/lacak/${encodeURIComponent(record.id)}`} className="font-bold text-accent underline hover:text-primary">
          Lacak Pesanan
        </Link>.
      </p>
    </div>
  )

  return (
    <PageShell
      crumbs={[['Pesanan saya', '/lacak'], [`#${record.id}`]]}
      title={status.confirmPageTitle}
    >
      <div data-pop style={{ '--pop-delay': '70ms' }} className="mb-4 lg:hidden">
        <OrderSteps
          current={status.step}
          stepsOverride={getOrderSteps(record, status.step)}
          variant="mobile"
        />
      </div>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <OrderStatusBanner record={record} status={status} />
          <OrderSummary
            totalLabel={totalLabel}
            total={record.total}
            extra={record.status === 'waiting' ? 0 : (record.extra ?? EXTRA)}
            orderIdOverride={record.id}
            orderIdNotice={saveIdNotice}
            summaryRows={getSummaryRows(record)}
          />
        </div>

        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '120ms' }} className="hidden lg:block">
            <OrderSteps
              current={status.step}
              stepsOverride={getOrderSteps(record, status.step)}
            />
          </div>

          <OrderStatusCard record={record} onPay={handlePay} />

          <OrderHelpCard />
        </aside>
      </div>
    </PageShell>
  )
}