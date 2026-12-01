import { useState } from 'react'
import { Link } from 'react-router-dom'
import { products } from '../data/products.js'
import { rupiah } from '../data/format.js'
import { PriceRowContent } from './PriceCard.jsx'

const pages = [products.slice(0, 9), products.slice(9)]

function Arrow({ dir, onClick, disabled = false }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={dir === 'prev' ? 'Harga sebelumnya' : 'Harga berikutnya'}
      className="cursor-pointer p-2 text-surface transition hover:scale-125 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100">
      <svg width="16" height="22" viewBox="0 0 16 22" fill="currentColor">
        <path d={dir === 'prev' ? 'M16 0v22L0 11Z' : 'M0 0v22l16-11Z'} />
      </svg>
    </button>
  )
}

export default function PriceCarousel() {
  const [page, setPage] = useState(0)
  const go = (step) => setPage((current) => Math.min(pages.length - 1, Math.max(0, current + step)))

  return (
    <div className="relative">
      <div className="absolute top-1/2 right-full mr-2 hidden -translate-y-1/2 md:block xl:mr-4"><Arrow dir="prev" disabled={page === 0} onClick={() => go(-1)} /></div>
      <div className="absolute top-1/2 left-full ml-2 hidden -translate-y-1/2 md:block xl:ml-4"><Arrow dir="next" disabled={page === pages.length - 1} onClick={() => go(1)} /></div>

      <div className="-mx-3 -my-4 overflow-hidden px-3 py-4">
        <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${page * 100}%)` }}>
          {pages.map((items, i) => (
            <ul key={i} inert={page !== i} className="flex w-full shrink-0 flex-wrap content-start justify-center gap-3 lg:gap-4">
              {items.map((product, n) => (
                <li key={product.id} data-pop style={{ '--pop-delay': `${n * 65}ms` }} className="w-full md:w-[calc(50%-0.375rem)] lg:w-[calc((100%-2rem)/3)]">
                  <Link to={`/pesan?jenis=${product.id}`}
                    className={`card-hover flex h-full items-center gap-3 rounded-xl border border-primary p-3 text-primary md:rounded-2xl md:p-3.5 xl:gap-4 ${n % 2 ? 'bg-surface' : 'bg-white'}`}>
                    <span className="contents md:hidden"><PriceRowContent product={product} /></span>
                    <span className="hidden w-full items-center gap-3 md:flex xl:gap-4">
                      <img src="/img/harga-cake.webp" alt="" className="size-20 shrink-0 rounded-xl object-cover xl:size-[120px]" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-base leading-6 font-semibold text-accent xl:text-xl">{product.name}</span>
                        <span className="block">{product.size}</span>
                        <span className="mt-2 block text-accent xl:mt-3">Mulai dari</span>
                        <span className="block text-lg font-extrabold xl:text-xl">{rupiah(product.price)}</span>
                      </span>
                      <svg width="14" height="18" viewBox="0 0 14 18" className="shrink-0 fill-accent"><path d="M0 0v18l14-9Z" /></svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 text-white md:hidden">
        <Arrow dir="prev" disabled={page === 0} onClick={() => go(-1)} />
        <span className="font-bold">{page + 1} / {pages.length}</span>
        <Arrow dir="next" disabled={page === pages.length - 1} onClick={() => go(1)} />
      </div>
    </div>
  )
}
