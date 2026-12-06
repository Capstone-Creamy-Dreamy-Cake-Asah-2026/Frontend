import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'

const dateText = (d) => (d ? new Date(`${d}T00:00`).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-')

export default function OrderSummary({
  totalLabel,
  total,
  extra = 0,
  showOrderId = true,
  orderIdOverride,
  summaryRows,
}) {
  const { order, size, spongeExtra, flavourExtra } = useOrder()
  const rows = summaryRows
    ? [...summaryRows]
    : [
        ['Jenis kue', size.label, rupiah(size.price)],
        ['Kue dasar', order.sponge, spongeExtra ? rupiah(spongeExtra) : '0'],
        ['Rasa kue', order.flavour, flavourExtra ? rupiah(flavourExtra) : '0'],
        ['Tema/warna', [order.theme, order.color].filter(Boolean).join('/'), '0'],
        ['Tulisan di kue', order.text || '-'],
        ['Referensi desain', order.files.join(', ') || order.reference || '-'],
        ['Tanggal penerimaan', dateText(order.date)],
        ['Jam', order.time ? `${order.time.replace(':', '.')} WIB` : '-'],
        ['Jenis penerimaan', order.method],
        ['Alamat', order.address || '-'],
        ['Catatan tambahan', order.note || '-'],
      ]
  if (extra) rows.push(['Tambahan lain', 'Kesulitan desain, warna, dekorasi', rupiah(extra)])
  const displayOrderId = orderIdOverride ?? (order.id || 'C-12345')

  return (
    <>
      {showOrderId && (
        <p data-pop style={{ '--pop-delay': '140ms' }} className="flex justify-between rounded-2xl bg-primary p-4 text-base font-bold text-white md:text-xl">
          <span>ID Pesanan</span><span>#{displayOrderId}</span>
        </p>
      )}
      <section data-pop style={{ '--pop-delay': '200ms' }} className="rounded-2xl border border-primary bg-white p-4">
        <h2 className="mb-3 font-bold">RINCIAN PESANAN</h2>
        <dl className="space-y-2">
          {rows.map(([label, value, price]) => (
            <div key={label} className="grid grid-cols-[1fr_auto] gap-x-3 md:grid-cols-[1fr_1.4fr_7rem]">
              <dt className="text-xs md:text-sm">{label}</dt>
              <dd className="col-start-1 break-words md:col-start-2">{value || '-'}</dd>
              <dd className="col-start-2 row-start-1 text-right font-bold md:col-start-3">{price}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex justify-between font-bold"><span>{totalLabel}</span><span>{rupiah(total)}</span></p>
      </section>
    </>
  )
}
