import { useNavigate } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'

export default function Confirmation() {
  const { update, estimate } = useOrder()
  const navigate = useNavigate()

  return (
    <PageShell crumbs={[['Pesanan saya', '/lacak'], ['Custom Kue']]} title="Permintaan kuemu sudah terkirim!">
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <div data-pop style={{ '--pop-delay': '90ms' }} className="rounded-2xl border border-primary bg-blush p-4">
            <h2 className="text-lg font-bold">Menunggu konfirmasi admin</h2>
            <p>Admin sedang meninjau desain, harga, dan jadwal pengambilanmu. Notifikasi akan dikirim melalui WhatsApp atau email.</p>
          </div>
          <OrderSummary totalLabel="ESTIMASI SEMENTARA" total={estimate} />
        </div>
        <aside className="space-y-4 lg:sticky lg:top-28 lg:max-h-[calc(100dvh/0.9-7.5rem)] lg:overflow-y-auto scrollbar-hide lg:pb-1">
          <div data-pop style={{ '--pop-delay': '120ms' }}><OrderSteps current={3} /></div>
          <section data-pop style={{ '--pop-delay': '200ms' }} className="panel">
            <h2 className="font-bold text-accent">ESTIMASI SEMENTARA</h2>
            <p className="my-2 text-3xl font-extrabold">{rupiah(estimate)}</p>
            <p className="mb-3 rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">Pembayaran baru tersedia setelah harga dikonfirmasi admin.</p>
            <button type="button" className="btn-secondary w-full" disabled>Menunggu harga final</button>
          </section>
          {/* Hanya untuk demo, hapus saat sudah ada backend */}
          <button type="button" data-pop style={{ '--pop-delay': '260ms' }} className="w-full cursor-pointer text-xs underline" onClick={() => { update({ status: 'confirmed' }); navigate('/pesan/pembayaran') }}>
            Demo: anggap admin sudah konfirmasi
          </button>
        </aside>
      </div>
    </PageShell>
  )
}
