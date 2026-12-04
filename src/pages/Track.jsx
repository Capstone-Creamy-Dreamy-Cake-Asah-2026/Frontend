import { useState } from 'react'
import { Link } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'

const EXTRA = 25000
const states = {
  waiting: { step: 3, title: 'Menunggu konfirmasi harga', note: 'Admin sedang meninjau pesananmu.' },
  confirmed: { step: 4, title: 'Menunggu pembayaran', note: 'Harga final sudah dikonfirmasi.' },
  paid: { step: 5, title: 'Pesananmu sedang disiapkan', note: 'Kami kabari lewat email dan WhatsApp saat kue siap.' },
}

export default function Track() {
  const { order, estimate } = useOrder()
  const [input, setInput] = useState(order.id)
  const [searched, setSearched] = useState(order.id)
  const found = order.id && searched.replace('#', '').trim().toUpperCase() === order.id
  const state = states[order.status]

  return (
    <PageShell crumbs={[['Lacak Pesanan']]} title={found && order.status === 'paid' ? 'Kue manismu sedang disiapkan' : 'Lacak pesananmu'}>
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="space-y-4">
          <form data-pop style={{ '--pop-delay': '90ms' }} className="panel" onSubmit={(e) => { e.preventDefault(); setSearched(input) }}>
            <h2 className="title-panel">Lacak dengan ID Pesanan</h2>
            <p className="my-2">Masukkan nomor pesanan yang kami kirim lewat email atau WhatsApp. Kamu tidak perlu login.</p>
            <label htmlFor="order-id" className="font-bold">Nomor pesanan</label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input id="order-id" value={input} onChange={(e) => setInput(e.target.value)} placeholder="C-12345" required className="min-w-0 flex-1 rounded-full bg-surface px-5 py-3 outline-none focus:ring-2 focus:ring-accent" />
              <button type="submit" className="btn-primary sm:w-48">Lacak pesanan</button>
            </div>
          </form>
          {found && state ? (
            <>
              <div data-pop style={{ '--pop-delay': '120ms' }} className="rounded-2xl border border-primary bg-blush p-4">
                <h2 className="text-lg font-bold">{state.title}</h2>
                <p>{state.note}</p>
                {order.status === 'confirmed' && <Link to="/pesan/pembayaran" className="btn-primary mt-3">Bayar sekarang</Link>}
              </div>
              <OrderSummary
                totalLabel={order.status === 'waiting' ? 'ESTIMASI SEMENTARA' : 'TOTAL'}
                total={order.status === 'waiting' ? estimate : estimate + EXTRA}
                extra={order.status === 'waiting' ? 0 : EXTRA}
              />
            </>
          ) : (
            searched && <p data-pop style={{ '--pop-delay': '120ms' }} className="panel" role="status">Pesanan dengan nomor itu belum ditemukan.</p>
          )}
        </div>
        <aside className="space-y-4 lg:sticky lg:top-28 lg:max-h-[calc(100dvh/0.9-7.5rem)] lg:overflow-y-auto scrollbar-hide lg:pb-1">
          {found && state && <div data-pop style={{ '--pop-delay': '120ms' }}><OrderSteps current={state.step} /></div>}
          <section data-pop style={{ '--pop-delay': '200ms' }} className="rounded-2xl border border-primary bg-blush p-5">
            <h2 className="text-base font-bold">Butuh bantuan dengan pesananmu?</h2>
            <p className="my-2">Sampaikan ID Pesanan agar admin mudah membantu.</p>
            <div className="text-right"><a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="btn-primary">Hubungi admin</a></div>
          </section>
        </aside>
      </div>
    </PageShell>
  )
}
