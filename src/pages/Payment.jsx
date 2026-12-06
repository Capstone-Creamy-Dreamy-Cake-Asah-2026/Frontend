import { useNavigate } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'

const EXTRA = 25000 // contoh tambahan dari admin (sesuai desain)

export default function Payment() {
  const { order, update, estimate } = useOrder()
  const navigate = useNavigate()
  const total = estimate + EXTRA

  return (
    <PageShell crumbs={[['Pesanan saya', '/lacak'], [`#${order.id || 'C-12345'}`], ['Pembayaran']]} title="Selangkah lagi menuju kue impianmu">
      <div data-pop style={{ '--pop-delay': '70ms' }} className="mb-4 lg:hidden">
        <OrderSteps current={4} variant="mobile" />
      </div>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <div data-pop style={{ '--pop-delay': '90ms' }} className="rounded-2xl border border-primary bg-blush p-4">
            <h2 className="text-lg font-bold">Harga final telah dikonfirmasi admin</h2>
            <p>Silakan pilih metode pembayaran.</p>
          </div>
          <OrderSummary totalLabel="TOTAL" total={total} extra={EXTRA} />
        </div>
        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '120ms' }} className="hidden lg:block"><OrderSteps current={4} /></div>
          <section data-pop style={{ '--pop-delay': '200ms' }} className="panel">
            <h2 className="font-bold text-accent">TOTAL PEMBAYARAN</h2>
            <p className="my-2 text-3xl font-extrabold">{rupiah(total)}</p>
            <p className="mb-3 rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">Harga sudah ditambah kesulitan desain, warna, dan dekorasi.</p>
            <button type="button" className="btn-primary w-full" onClick={() => { update({ status: 'paid' }); navigate(order.id ? `/pesan/${encodeURIComponent(order.id)}` : '/lacak') }}>Lanjutkan pembayaran</button>
          </section>
        </aside>
      </div>
    </PageShell>
  )
}
