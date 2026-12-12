import { rupiah } from '../data/format.js'
import { getStatusBannerTitle, getStatusMessage } from '../utils/orderStatus.js'

export function OrderStatusBanner({ record, status }) {
  const isFailure = record.status === 'failed' || record.status === 'cancelled'
  const showAddress = (record.status === 'ready' || record.status === 'shipped')
    && record.method === 'Kurir'
    && record.address
    && record.address !== '-'

  return (
    <div
      data-pop
      style={{ '--pop-delay': '90ms' }}
      className={`rounded-2xl border p-4 md:p-5 ${
        isFailure
          ? 'border-red-300 bg-red-50 text-red-900'
          : 'border-primary bg-blush'
      }`}
    >
      <h2 className="text-lg font-bold">{getStatusBannerTitle(record, status)}</h2>
      <p className="mt-1 text-sm md:text-base">{getStatusMessage(record, status)}</p>
      {showAddress && (
        <p className="mt-2 rounded-xl bg-white/80 px-3 py-2 text-xs text-primary md:text-sm">
          <b>Alamat tujuan:</b> {record.address}
        </p>
      )}
    </div>
  )
}

export function PaidStatusBadge() {
  return (
    <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-primary bg-[rgba(66,98,75,0.5)] px-3 py-1 text-xs font-bold text-primary">
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4 shrink-0">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
          clipRule="evenodd"
        />
      </svg>
      <span>Lunas</span>
    </span>
  )
}

export function PaidPaymentCard({ total }) {
  return (
    <section data-pop style={{ '--pop-delay': '200ms' }} className="panel">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-bold text-accent">TOTAL PEMBAYARAN</h2>
        <PaidStatusBadge />
      </div>
      <p className="mt-2 text-3xl font-extrabold">{rupiah(total)}</p>
    </section>
  )
}

export function OrderStatusCard({
  record,
  onPay,
  onCancel,
  paying = false,
  canceling = false,
  payError = '',
  cancelError = '',
}) {
  if (record.status === 'failed' || record.status === 'cancelled') {
    const cancelled = record.status === 'cancelled'

    return (
      <section data-pop style={{ '--pop-delay': '200ms' }} className="panel border border-red-300 bg-red-50">
        <h2 className="font-bold text-red-900">STATUS PESANAN</h2>
        <p className="my-2 text-2xl font-extrabold text-red-700">
          {cancelled ? 'Pesanan dibatalkan' : 'Pesanan gagal'}
        </p>
        <p className="text-xs text-red-800">
          {cancelled
            ? 'Pembayaran tidak diselesaikan atau pesanan dibatalkan.'
            : 'Pesanan tidak dapat diproses. Hubungi admin untuk bantuan.'}
        </p>
      </section>
    )
  }

  if (record.status === 'waiting') {
    return (
      <section data-pop style={{ '--pop-delay': '200ms' }} className="panel">
        <h2 className="font-bold text-accent">ESTIMASI SEMENTARA</h2>
        <p className="my-2 text-3xl font-extrabold">{rupiah(record.total)}</p>
        <p className="mb-3 rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">
          Pembayaran baru tersedia setelah harga dikonfirmasi admin.
        </p>
        <button type="button" className="btn-secondary w-full" disabled>
          Menunggu harga final
        </button>
        <button
          type="button"
          className="mt-3 w-full rounded-full border border-red-500 px-5 py-3 text-sm font-bold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={canceling}
          onClick={onCancel}
        >
          {canceling ? 'Membatalkan pesanan...' : 'Batalkan pesanan'}
        </button>
        {cancelError && (
          <p role="alert" className="mt-3 rounded-lg border border-red-300 bg-red-50 p-2.5 text-xs font-semibold text-red-800">
            {cancelError}
          </p>
        )}
      </section>
    )
  }

  if (record.status === 'confirmed') {
    return (
      <section data-pop style={{ '--pop-delay': '200ms' }} className="panel space-y-3">
        <div>
          <h2 className="font-bold text-accent">TOTAL PEMBAYARAN</h2>
          <p className="my-2 text-3xl font-extrabold">{rupiah(record.total)}</p>
          <p className="rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">
            Harga sudah ditambah kesulitan desain, warna, dan dekorasi.
          </p>
        </div>

        {payError && (
          <p role="alert" className="rounded-lg border border-accent bg-soft p-2.5 text-xs font-semibold text-accent">
            {payError}
          </p>
        )}

        <button type="button" className="btn-primary w-full disabled:opacity-60" disabled={paying} onClick={onPay}>
          {paying ? 'Menyiapkan Pembayaran...' : 'Lanjutkan pembayaran'}
        </button>
      </section>
    )
  }

  return <PaidPaymentCard total={record.total} />
}

export function OrderHelpCard() {
  return (
    <section
      data-pop
      style={{ '--pop-delay': '240ms' }}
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
  )
}
