import OrderSteps from '../components/OrderSteps.jsx'
import OrderSummary from '../components/OrderSummary.jsx'
import PageShell from '../components/PageShell.jsx'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'

const EXTRA = 25000

export default function OrderReady() {
  const { order, estimate } = useOrder()
  const received = order.status === 'completed'

  const isCourier = order.method === 'Kurir'
  const finalTotal = estimate + EXTRA
  const methodLabel = order.payment === 'qris' ? 'QRIS' : 'Virtual Account'
  const pickupDate = order.date
    ? new Date(`${order.date}T00:00`).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''
  const pickupTime = order.time ? `${order.time.replace(':', '.')} WIB` : ''

  return (
    <PageShell
      crumbs={[['Pesan Kue', '/pesan'], ['Pesanan Siap']]}
      title={received ? 'Terima kasih sudah memesan!' : 'Kue manismu sudah siap diterima!'}
    >

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        {/* Kolom Kiri: Banner Status + Rincian Pesanan */}
        <div className="space-y-4">
          <div
            data-pop
            style={{ '--pop-delay': '90ms' }}
            className="rounded-2xl border border-primary bg-blush p-4 md:p-5"
          >
            {received ? (
              <>
                <h2 className="text-lg font-bold">Pesanan telah diterima</h2>
                <p className="mt-1 text-sm md:text-base">
                  Semoga kuenya bikin momen spesialmu makin berkesan. Jangan lupa simpan di suhu ruang sejuk atau kulkas sebelum disajikan, ya!
                </p>
              </>
            ) : isCourier ? (
              <>
                <h2 className="text-lg font-bold">Kue siap diantar ke alamatmu</h2>
                <p className="mt-1 text-sm md:text-base">
                  Pesananmu sudah selesai dibuat dan dikemas rapi. Kurir akan mengantar ke alamat tujuan
                  {pickupDate ? (
                    <>
                      {' '}pada <b>{pickupDate}</b>
                      {pickupTime ? ` pukul ${pickupTime}` : ''}
                    </>
                  ) : null}
                  .
                </p>
                {order.address && (
                  <p className="mt-2 rounded-xl bg-white/80 px-3 py-2 text-xs text-primary md:text-sm">
                    <b>Alamat tujuan:</b> {order.address}
                  </p>
                )}
              </>
            ) : (
              <>
                <h2 className="text-lg font-bold">Kue siap diambil di studio</h2>
                <p className="mt-1 text-sm md:text-base">
                  Pesananmu sudah selesai dibuat dan dikemas rapi. Silakan ambil pesananmu
                  {pickupDate ? (
                    <>
                      {' '}pada <b>{pickupDate}</b>
                      {pickupTime ? ` pukul ${pickupTime}` : ''}
                    </>
                  ) : null}{' '}
                  dengan menunjukkan ID Pesanan kepada admin.
                </p>
              </>
            )}
          </div>

          <OrderSummary totalLabel="TOTAL PEMBAYARAN" total={finalTotal} showOrderId={false} />
        </div>

        {/* Kolom Kanan: Stepper + Konfirmasi Penerimaan + Bantuan */}
        <aside className="space-y-4 lg:sticky lg:top-28">
          <div data-pop style={{ '--pop-delay': '120ms' }}>
            <OrderSteps current={6} />
          </div>

          <section data-pop style={{ '--pop-delay': '200ms' }} className="panel space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-wide text-accent uppercase">
                Status Pembayaran
              </span>
              <span className="rounded-full bg-blush px-3 py-1 text-xs font-bold text-primary">
                Sudah dibayar · Lunas
              </span>
            </div>
            <div className="rounded-xl border border-blush bg-soft p-3 text-xs text-accent space-y-1">
              <p><b>Metode:</b> {methodLabel}</p>
              <p><b>Total dibayar:</b> {rupiah(finalTotal)}</p>
            </div>
          </section>

          <section data-pop style={{ '--pop-delay': '260ms' }} className="panel space-y-3">
            <h2 className="title-panel">Butuh bantuan dengan pesananmu?</h2>
            <p className="text-xs text-accent md:text-sm">
              Sampaikan ID Pesanan agar admin mudah membantu.
            </p>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-chat'))}
              className="btn-primary w-full"
            >
              Hubungi admin
            </button>
          </section>
        </aside>
      </div>
    </PageShell>
  )
}