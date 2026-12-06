import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import { OrderHelpCard, OrderStatusBanner, OrderStatusCard } from '../components/OrderStatusPanels.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { demoTrackOrders } from '../data/trackOrders.js'
import {
  EXTRA,
  getCurrentOrderRecord,
  getOrderSteps,
  getSummaryRows,
  normalizeOrderId,
  resolveOrderRecord,
  statusDetails,
} from '../utils/orderStatus.js'

const nextDemoStep = {
  waiting: { status: 'confirmed', label: 'Demo: anggap admin sudah konfirmasi' },
  paid: { status: 'ready', label: 'Demo: anggap pesanan siap' },
  shipped: { status: 'completed', label: 'Demo: anggap pesanan sudah diterima' },
}

export default function Confirmation() {
  const { id } = useParams()
  const { order, update, estimate, size, spongeExtra, flavourExtra } = useOrder()
  const [demoOverrides, setDemoOverrides] = useState({})

  const normalizedId = normalizeOrderId(id ?? order.id ?? '')
  const currentOrder = getCurrentOrderRecord(order, estimate, size, spongeExtra, flavourExtra)
  const { record, isContextOrder } = resolveOrderRecord(
    normalizedId,
    currentOrder,
    demoTrackOrders,
    demoOverrides[normalizedId],
  )

  const status = record ? statusDetails[record.status] : null
  const hasRecord = Boolean(record && status)

  const setOrderState = (patch) => {
    if (isContextOrder) {
      update(patch)
      return
    }
    setDemoOverrides((prev) => ({
      ...prev,
      [normalizedId]: { ...prev[normalizedId], ...patch },
    }))
  }

  const handlePay = () => {
    setOrderState({ status: 'paid' })
  }

  const getDemoAction = () => {
    if (!record) return null
    if (record.status === 'ready') {
      return record.method === 'Kurir'
        ? { status: 'shipped', label: 'Demo: anggap pesanan sedang dikirim' }
        : { status: 'completed', label: 'Demo: anggap pesanan sudah diterima' }
    }
    return nextDemoStep[record.status] ?? null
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

  const demoAction = getDemoAction()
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

          {/* Hanya untuk demo, hapus saat sudah ada backend */}
          {demoAction && (
            <button
              type="button"
              data-pop
              style={{ '--pop-delay': '260ms' }}
              className="w-full cursor-pointer text-xs underline"
              onClick={() => setOrderState({ status: demoAction.status })}
            >
              {demoAction.label}
            </button>
          )}
        </aside>
      </div>
    </PageShell>
  )
}
