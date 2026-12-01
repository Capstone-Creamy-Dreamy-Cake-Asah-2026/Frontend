import { useNavigate } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'

const methods = [['va', 'Virtual Account · BCA, Mandiri, BNI, BRI'], ['qris', 'QRIS']]
const EXTRA = 25000 // contoh tambahan dari admin (sesuai desain)

export default function Payment() {
  const { order, update, estimate } = useOrder()
  const navigate = useNavigate()
  const total = estimate + EXTRA

  return (
    <PageShell crumbs={[['Pesanan saya', '/lacak'], [`#${order.id || 'C-12345'}`], ['Pembayaran']]} title="Selangkah lagi menuju kue impianmu">
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <div className="rounded-2xl border border-primary bg-blush p-4">
            <h2 className="text-lg font-bold">Harga final telah dikonfirmasi admin</h2>
            <p>Silakan pilih metode pembayaran.</p>
          </div>
          <OrderSummary totalLabel="TOTAL" total={total} extra={EXTRA} />
          <fieldset className="panel">
            <legend className="sr-only">Metode pembayaran</legend>
            <h2 className="title-panel mb-4">Metode pembayaran</h2>
            <div className="space-y-3">
              {methods.map(([value, label]) => (
                <label key={value} className={`flex cursor-pointer items-center gap-3 rounded-full border border-accent px-4 py-3 ${order.payment === value ? 'bg-surface' : ''}`}>
                  <input type="radio" name="payment" className="size-[18px] accent-accent" checked={order.payment === value} onChange={() => update({ payment: value })} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <aside className="space-y-4">
          <OrderSteps current={4} />
          <section className="panel">
            <h2 className="font-bold text-accent">TOTAL PEMBAYARAN</h2>
            <p className="my-2 text-3xl font-extrabold">{rupiah(total)}</p>
            <p className="mb-3 rounded-lg border-l-4 border-accent bg-soft p-3 text-xs text-accent">Harga sudah ditambah kesulitan desain, warna, dan dekorasi.</p>
            <button type="button" className="btn-primary w-full" onClick={() => { update({ status: 'paid' }); navigate('/lacak') }}>Lanjutkan pembayaran</button>
          </section>
        </aside>
      </div>
    </PageShell>
  )
}
