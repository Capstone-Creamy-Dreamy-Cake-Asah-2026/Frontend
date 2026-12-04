import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import OrderSteps from '../components/OrderSteps.jsx'
import PageShell from '../components/PageShell.jsx'
import { PriceRowContent } from '../components/PriceCard.jsx'
import { useOrder } from '../context/order.js'
import { products } from '../data/products.js'
import { rupiah } from '../data/format.js'

const PER_PAGE = 8
const pageCount = Math.ceil(products.length / PER_PAGE)
const arrow = 'grid size-8 cursor-pointer place-items-center rounded-full border border-accent text-accent disabled:cursor-default disabled:opacity-40'

export default function ChooseCake() {
  const { order, update, product, size } = useOrder()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const [page, setPage] = useState(() => Math.floor(Math.max(0, products.findIndex((p) => p.id === (params.get('jenis') ?? order.productId))) / PER_PAGE))

  // Pilihan dari kartu harga / galeri ikut terbawa lewat URL
  const jenis = params.get('jenis')
  const ref = params.get('ref')
  useEffect(() => {
    if (jenis) update({ productId: jenis, sizeIndex: 0, reference: ref ?? '' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jenis, ref])

  return (
    <PageShell crumbs={[['Custom Kue']]} title="Pilih Jenis Cake dan Ukuran">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="order-2 space-y-4 lg:order-1">
          <section className="panel">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="title-panel">Pilih jenis cake favoritmu</h2>
              <div className="flex items-center gap-2 font-semibold">
                <button type="button" className={arrow} disabled={page === 0} onClick={() => setPage(page - 1)} aria-label="Halaman sebelumnya">‹</button>
                {page + 1} / {pageCount}
                <button type="button" className={arrow} disabled={page === pageCount - 1} onClick={() => setPage(page + 1)} aria-label="Halaman berikutnya">›</button>
              </div>
            </div>
            <ul className="grid gap-3 md:grid-cols-2">
              {products.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((p, i) => (
                <li key={`${page}-${p.id}`} data-pop style={{ '--pop-delay': `${i * 55}ms` }}>
                  <button type="button" aria-pressed={p.id === product.id} onClick={() => update({ productId: p.id, sizeIndex: 0 })}
                    className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left ${p.id === product.id ? 'border-2 border-accent bg-surface' : 'border-accent bg-white'}`}>
                    <PriceRowContent product={p} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <fieldset className="panel" data-reveal>
            <legend className="sr-only">Pilih ukuran</legend>
            <h2 className="title-panel mb-4">Pilih ukuran</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {product.sizes.map((s, i) => (
                <label key={`${product.id}-${s.label}`} data-pop style={{ '--pop-delay': `${i * 60}ms` }} className={`flex cursor-pointer items-center gap-3 rounded-xl border border-accent p-4 ${s.label === size.label ? 'bg-surface' : 'bg-white'}`}>
                  <input type="radio" name="size" className="size-5 accent-accent" checked={s.label === size.label} onChange={() => update({ sizeIndex: product.sizes.indexOf(s) })} />
                  <span className="flex-1"><span className="block text-base">{s.label}</span><span className="block text-xs text-accent">{s.detail}</span></span>
                  <span className="text-right"><span className="block text-xs text-accent">Mulai dari</span><span className="text-base font-extrabold">{rupiah(s.price)}</span></span>
                </label>
              ))}
            </div>
          </fieldset>
          <div data-pop style={{ '--pop-delay': '140ms' }} className="flex justify-end">
            <button type="button" className="btn-primary w-full md:w-auto" onClick={() => navigate('/pesan/form')}>Lanjut ke Form Pemesanan</button>
          </div>
        </div>
        <aside className="order-1 lg:order-2 lg:sticky lg:top-28 lg:max-h-[calc(100dvh/0.9-7.5rem)] lg:overflow-y-auto scrollbar-hide lg:pb-1">
          <div data-pop style={{ '--pop-delay': '120ms' }}><OrderSteps current={1} /></div>
        </aside>
      </div>
    </PageShell>
  )
}
