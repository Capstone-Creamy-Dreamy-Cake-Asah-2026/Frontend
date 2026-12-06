import { Link, useNavigate, useParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { demoTrackOrders } from '../data/trackOrders.js'
import { rupiah } from '../data/format.js'

const EXTRA = 25000

const statusDetails = {
  waiting: {
    step: 3,
    pageTitle: 'Lacak pesananmu',
    title: 'Menunggu konfirmasi harga',
    note: 'Admin sedang meninjau detail desain dan jadwal pesananmu.',
  },
  confirmed: {
    step: 4,
    pageTitle: 'Lacak pesananmu',
    title: 'Menunggu pembayaran',
    note: 'Harga final sudah dikonfirmasi. Pesanan akan disiapkan setelah pembayaran diterima.',
  },
  paid: {
    step: 5,
    pageTitle: 'Kue manismu sedang disiapkan',
    title: 'Pesananmu sedang disiapkan',
    note: 'Pembayaran sudah diterima. Pesananmu sedang dibuat oleh tim dapur.',
  },
  ready: {
    step: 6,
    pageTitle: 'Kue manismu siap diterima',
    title: 'Kue siap diterima',
    note: 'Pesanan selesai dibuat dan dikemas rapi.',
  },
  completed: {
    step: 6,
    pageTitle: 'Terima kasih sudah memesan!',
    title: 'Pesanan telah diterima',
    note: 'Semoga kuenya bikin momen spesialmu makin berkesan.',
  },
}

const normalizeOrderId = (value) => value.replace(/^#/, '').trim().toUpperCase()
const formatDate = (date) => (date
  ? new Date(`${date}T00:00`).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  : '-')
const formatTime = (time) => (time ? `${time.replace(':', '.')} WIB` : '-')

function getCurrentOrderRecord(order, estimate, size, spongeExtra, flavourExtra) {
  if (!statusDetails[order.status] || !order.id) return null

  const paymentIsComplete = ['paid', 'ready', 'completed'].includes(order.status)

  return {
    id: normalizeOrderId(order.id),
    status: order.status,
    cake: size.label,
    basePrice: size.price,
    sponge: order.sponge,
    spongeExtra,
    flavour: order.flavour,
    flavourExtra,
    theme: order.theme,
    color: order.color,
    text: order.text,
    reference: order.files.join(', ') || order.reference || '-',
    date: order.date,
    time: order.time,
    method: order.method,
    address: order.address || '-',
    note: order.note || '-',
    extra: order.status === 'waiting' ? 0 : EXTRA,
    total: order.status === 'waiting' ? estimate : estimate + EXTRA,
    paymentStatus: paymentIsComplete ? 'Lunas' : order.status === 'waiting' ? 'Belum tersedia' : 'Belum dibayar',
    paymentMethod: order.payment === 'qris' ? 'QRIS' : 'Virtual Account',
  }
}

function getSummaryRows(record) {
  return [
    ['Jenis kue', record.cake, rupiah(record.basePrice)],
    ['Kue dasar', record.sponge, record.spongeExtra ? rupiah(record.spongeExtra) : '0'],
    ['Rasa kue', record.flavour, record.flavourExtra ? rupiah(record.flavourExtra) : '0'],
    ['Tema/warna', [record.theme, record.color].filter(Boolean).join('/'), '0'],
    ['Tulisan di kue', record.text || '-'],
    ['Referensi desain', record.reference || '-'],
    ['Tanggal penerimaan', formatDate(record.date)],
    ['Jam', formatTime(record.time)],
    ['Jenis penerimaan', record.method],
    ['Alamat', record.address || '-'],
    ['Catatan tambahan', record.note || '-'],
  ]
}

function getSteps(record, current) {
  const pickupDate = formatDate(record.date)
  const pickupTime = record.time ? record.time.replace(':', '.') : ''
  const schedule = [pickupDate !== '-' ? pickupDate : '', pickupTime ? `${pickupTime} WIB` : '']
    .filter(Boolean)
    .join(' · ')

  return [
    {
      label: 'Pilih jenis cake dan ukuran',
      meta: current > 1 ? 'Tahap selesai' : 'Sedang dipilih',
      detail: `${record.cake} (${rupiah(record.basePrice)})`,
    },
    {
      label: 'Form pemesanan',
      meta: current > 2 ? 'Pesanan anda tercatat' : 'Belum diisi',
      detail: `${record.sponge}, ${record.flavour} · ${record.method}`,
    },
    {
      label: 'Tunggu konfirmasi harga',
      meta: current > 3 ? 'Harga telah dikonfirmasi' : current === 3 ? 'Menunggu konfirmasi admin' : 'Belum diproses',
      detail: current > 3 ? `Harga final ${rupiah(record.total)}` : 'Admin meninjau detail desain & harga final',
    },
    {
      label: 'Pembayaran',
      meta: record.paymentStatus,
      detail: `${record.paymentMethod} · ${rupiah(record.total)}`,
    },
    {
      label: 'Pesananmu disiapkan',
      meta: current > 5 ? 'Kue selesai dibuat' : current === 5 ? 'Sedang diproses tim dapur' : 'Belum diproses',
      detail: `${record.cake} · ${record.sponge} (${record.flavour})`,
    },
    {
      label: 'Pesanan siap diterima',
      meta: record.status === 'completed'
        ? 'Pesanan sudah diterima'
        : current === 6
          ? 'Pesanan siap diterima'
          : schedule
            ? `Jadwal: ${schedule}`
            : 'Menunggu jadwal selesai',
      detail: record.method === 'Kurir' ? `Diantar ke ${record.address}` : 'Ambil pesananmu di studio',
    },
  ]
}

function getStatusMessage(record, status) {
  if (record.status === 'paid' || record.status === 'ready') {
    const schedule = [
      record.date ? formatDate(record.date) : '',
      record.time ? `${record.time.replace(':', '.')} WIB` : '',
    ].filter(Boolean).join(', ')
    const pickup = record.method === 'Kurir' ? 'diantar ke alamat tujuan' : 'diambil di studio'
    return `${status.note}${schedule ? ` Jadwal ${pickup} pada ${schedule}.` : ''}`
  }
  return status.note
}

export default function Track() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { order, estimate, size, spongeExtra, flavourExtra } = useOrder()
  const normalizedId = normalizeOrderId(id ?? '')

  const currentOrder = getCurrentOrderRecord(order, estimate, size, spongeExtra, flavourExtra)
  const record = demoTrackOrders[normalizedId]
    ?? (currentOrder?.id === normalizedId ? currentOrder : null)
  const status = record ? statusDetails[record.status] : null
  const hasRecord = Boolean(record && status)

  const handleSubmit = (event) => {
    event.preventDefault()
    const rawId = new FormData(event.currentTarget).get('order-id')
    if (typeof rawId !== 'string') return

    const orderId = normalizeOrderId(rawId)
    if (orderId) navigate(`/lacak/${encodeURIComponent(orderId)}`)
  }

  return (
    <PageShell
      crumbs={id ? [['Lacak Pesanan', '/lacak'], [id]] : [['Lacak Pesanan']]}
      title={status?.pageTitle ?? 'Lacak pesananmu'}
    >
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
                placeholder="C-12345"
                required
                className="min-w-0 flex-1 rounded-full bg-surface px-5 py-3 outline-none focus:ring-2 focus:ring-accent"
              />
              <button type="submit" className="btn-primary sm:w-48">Lacak pesanan</button>
            </div>
            {!id && (
              <p className="mt-3 text-xs text-accent">
                Demo: C-READY-001 (siap), C-PROCESS-001 (diproses), C-WAITING-001 (menunggu pembayaran).
              </p>
            )}
          </form>

          {id && hasRecord && (
            <>
              <div
                data-pop
                style={{ '--pop-delay': '120ms' }}
                className="rounded-2xl border border-primary bg-blush p-4"
              >
                <h2 className="text-lg font-bold">{status.title}</h2>
                <p>{getStatusMessage(record, status)}</p>
              </div>
              <OrderSummary
                totalLabel={record.status === 'waiting' ? 'ESTIMASI SEMENTARA' : 'TOTAL'}
                total={record.total}
                extra={record.extra}
                orderIdOverride={record.id}
                summaryRows={getSummaryRows(record)}
              />
            </>
          )}

          {id && !hasRecord && (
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

        <aside className="space-y-4 lg:sticky lg:top-28 lg:max-h-[calc(100dvh/0.9-7.5rem)] lg:overflow-y-auto scrollbar-hide lg:pb-1">
            <div data-pop style={{ '--pop-delay': '120ms' }}>
              <OrderSteps
                current={status?.step ?? 0}
                stepsOverride={hasRecord ? getSteps(record, status.step) : undefined}
              />
            </div>
            <section
              data-pop
              style={{ '--pop-delay': '200ms' }}
              className="rounded-2xl border border-primary bg-blush p-5"
            >
              <h2 className="text-base font-bold">Butuh bantuan dengan pesananmu?</h2>
              <p className="my-2">Sampaikan ID Pesanan agar admin mudah membantu.</p>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('open-chat'))}
                  className="btn-primary"
                >
                  Hubungi admin
                </button>
              </div>
            </section>
        </aside>
      </div>
    </PageShell>
  )
}
