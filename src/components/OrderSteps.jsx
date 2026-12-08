import { Fragment, useState } from 'react'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'

const EXTRA = 25000

function Chevron({ open, className = '' }) {
  return (
    <svg
      width="12"
      height="8"
      viewBox="0 0 16 10"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      aria-hidden="true"
      className={`transition-transform duration-300 ${open ? 'rotate-180' : ''} ${className}`}
    >
      <path d="M1 1l7 7 7-7" />
    </svg>
  )
}

function getCircleClass(n, current) {
  if (n < current) return 'bg-accent text-white'
  if (n === current) return 'bg-primary text-white'
  return 'border border-accent bg-white text-accent'
}

export default function OrderSteps({ current, stepsOverride, variant = 'desktop' }) {
  const { order, product, size, estimate } = useOrder()
  const [openSteps, setOpenSteps] = useState([])
  const [mobileExpanded, setMobileExpanded] = useState(false)

  const pickupDate = order.date
    ? new Date(`${order.date}T00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''
  const pickupTime = order.time ? order.time.replace(':', '.') : ''
  const stamp = order.submittedAt ? new Date(order.submittedAt) : null
  const stampText = stamp && !Number.isNaN(stamp.getTime())
    ? `${stamp.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })} · ${stamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.')}`
    : ''
  const methodLabel = order.payment === 'qris' ? 'QRIS' : 'Virtual Account'
  const finalTotal = rupiah(estimate + EXTRA)

  const defaultSteps = [
    {
      label: 'Pilih jenis cake dan ukuran',
      meta: current > 1 ? (stampText || 'Tahap selesai') : 'Sedang dipilih',
      detail: `${product?.name ?? '-'} · ${size?.label ?? '-'} (${rupiah(size?.price ?? 0)})`,
    },
    {
      label: 'Form pemesanan',
      meta: current > 2 ? (stampText || 'Pesanan anda tercatat') : current === 2 ? 'Sedang diisi' : 'Belum diisi',
      detail: current > 2
        ? `${order.sponge}, ${order.flavour} · ${order.method}`
        : 'Lengkapi rasa, desain, jadwal & kontak pemesan',
    },
    {
      label: 'Tunggu konfirmasi harga',
      meta: current > 3 ? (stampText || 'Harga telah dikonfirmasi') : current === 3 ? 'Menunggu konfirmasi admin' : 'Belum diproses',
      detail: current > 3
        ? `Harga final ${finalTotal}`
        : current === 3
          ? `Estimasi sementara ${rupiah(estimate)}`
          : 'Admin meninjau detail desain & harga final',
    },
    {
      label: 'Pembayaran',
      meta: current > 4 ? (stampText || 'Pembayaran tercatat otomatis') : current === 4 ? 'Menunggu pembayaran' : 'Belum dibayar',
      detail: current > 4
        ? `Pembayaran tercatat otomatis (${methodLabel} · ${finalTotal})`
        : current === 4
          ? `Total tagihan ${finalTotal}`
          : 'Pembayaran dibuka setelah harga final dikonfirmasi',
    },
    {
      label: 'Pesananmu disiapkan',
      meta: current > 5 ? (stampText || 'Kue selesai dibuat') : current === 5 ? 'Sedang diproses tim dapur' : 'Belum diproses',
      detail: current >= 5
        ? `${product.name} · ${order.sponge} (${order.flavour})`
        : 'Dibuat fresh setelah pembayaran terverifikasi',
    },
    {
      label: 'Pesanan siap diterima',
      meta: current === 6
        ? 'Pesanan siap diterima'
        : pickupDate
          ? `Jadwal: ${pickupDate}${pickupTime ? ` · ${pickupTime} WIB` : ''}`
          : 'Menunggu jadwal selesai',
      detail: order.method === 'Kurir'
        ? 'Diantar oleh kurir ke alamat tujuan'
        : `Ambil pesananmu di studio${pickupTime ? ` sebelum jam ${pickupTime}` : ''}`,
    },
  ]
  const steps = stepsOverride ?? defaultSteps

  const allOpen = openSteps.length === steps.length
  const toggleStep = (n) => {
    setOpenSteps((prev) => (prev.includes(n) ? prev.filter((item) => item !== n) : [...prev, n]))
  }
  const toggleAll = () => {
    setOpenSteps(allOpen ? [] : steps.map((_, i) => i + 1))
  }

  const renderStepList = (idPrefix) => (
    <ol>
      {steps.map((step, i) => {
        const n = i + 1
        const isOpen = openSteps.includes(n)
        return (
          <li key={step.label} aria-current={n === current ? 'step' : undefined} className="relative flex items-start gap-3 pb-3 last:pb-0">
            {n < steps.length && <span aria-hidden="true" className="absolute top-7 bottom-0 left-[13px] w-0.5 bg-accent" />}
            <span className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-full font-display text-base ${getCircleClass(n, current)}`}>{n}</span>
            <div className="min-w-0 flex-1 pt-0.5">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${idPrefix}-${n}`}
                onClick={() => toggleStep(n)}
                className="block w-full cursor-pointer text-left transition-opacity hover:opacity-80"
              >
                <span className={n <= current ? 'font-bold text-primary' : 'text-accent'}>{step.label}</span>
              </button>
              <div
                id={`${idPrefix}-${n}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="overflow-hidden">
                  <div className="pt-1 pb-1 text-xs leading-relaxed text-primary/85">
                    <p className="text-accent">{step.meta}</p>
                    <p>{step.detail}</p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ol>
  )

  if (variant === 'mobile') {
    const activeStep = current > 0 ? steps[current - 1] : null

    return (
      <section className="rounded-2xl border border-primary bg-white px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <h2 className="font-display text-xl text-primary">Perjalanan Pesananmu</h2>
          </div>
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            aria-expanded={mobileExpanded}
            aria-label={mobileExpanded ? 'Tutup rincian perjalanan pesanan' : 'Lihat rincian perjalanan pesanan'}
            className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-accent transition-colors hover:bg-surface"
          >
            <Chevron open={mobileExpanded} />
          </button>
        </div>

        <div className="mt-2.5 flex items-center" aria-hidden="true">
          {steps.map((step, i) => {
            const n = i + 1
            return (
              <Fragment key={step.label}>
                <span
                  className={`grid size-6 shrink-0 place-items-center rounded-full font-display text-xs ${getCircleClass(n, current)} ${n === current ? 'ring-2 ring-blush' : ''}`}
                >
                  {n}
                </span>
                {n < steps.length && (
                  <span className={`h-0.5 flex-1 ${n < current ? 'bg-accent' : 'bg-accent/25'}`} />
                )}
              </Fragment>
            )
          })}
        </div>

        <p className="mt-2 truncate text-xs text-primary">
          {activeStep ? (
            <>
              <span className="font-bold">{current}. {activeStep.label}</span>
            </>
          ) : (
            <span className="text-accent">Masukkan ID pesanan untuk melihat progres.</span>
          )}
        </p>

        <div
          inert={!mobileExpanded}
          className={`grid transition-[grid-template-rows] duration-300 ${mobileExpanded ? 'mt-3 grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
        >
          <div className="overflow-hidden">
            <div className="border-t border-blush pt-3">
              {renderStepList('order-step-mobile')}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="panel">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="title-panel">Perjalanan Pesananmu</h2>
        <button
          type="button"
          onClick={toggleAll}
          aria-expanded={allOpen}
          aria-label={allOpen ? 'Tutup semua detail' : 'Lihat semua detail'}
          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-accent transition-colors hover:bg-surface"
        >
          <Chevron open={allOpen} />
        </button>
      </div>
      {renderStepList('order-step')}
    </section>
  )
}
