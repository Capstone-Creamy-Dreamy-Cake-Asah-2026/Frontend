import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useOrder } from '../context/order.js'
import { rupiah } from '../data/format.js'
import { PriceRowContent } from './PriceCard.jsx'

function Arrow({ dir, onClick, disabled = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={dir === 'prev' ? 'Harga sebelumnya' : 'Harga berikutnya'}
      className="cursor-pointer p-2 text-surface transition hover:scale-125 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
    >
      <svg width="16" height="22" viewBox="0 0 16 22" fill="currentColor">
        <path d={dir === 'prev' ? 'M16 0v22L0 11Z' : 'M0 0v22l16-11Z'} />
      </svg>
    </button>
  )
}

export default function PriceCarousel() {
  const { products } = useOrder()
  const [page, setPage] = useState(0)
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)')
    const updateLayout = () => {
      setIsMobile(mediaQuery.matches)
      setPage(0)
    }

    mediaQuery.addEventListener('change', updateLayout)
    return () => mediaQuery.removeEventListener('change', updateLayout)
  }, [])

  const pageSize = isMobile ? 5 : 9
  const pages = Array.from({ length: Math.max(1, Math.ceil(products.length / pageSize)) }, (_, index) =>
    products.slice(index * pageSize, (index + 1) * pageSize),
  )
  const safePage = Math.min(page, pages.length - 1)
  const go = (step) => setPage((current) => Math.min(pages.length - 1, Math.max(0, current + step)))

  return (
    <div>
      <div className="-my-4 overflow-hidden py-4">
        <div className="-mx-3 px-3">
          <div
            className="flex transition-transform duration-500"
            style={{ width: `${pages.length * 100}%`, transform: `translateX(-${safePage * (100 / pages.length)}%)` }}
          >
            {pages.map((items, i) => (
              <ul
                key={i}
                inert={safePage !== i}
                className="flex shrink-0 flex-wrap content-start justify-center gap-3 px-3 lg:gap-4"
                style={{ flexBasis: `${100 / pages.length}%` }}
              >
                {items.map((product, n) => {
                  const displaySize = product?.size ?? product?.sizes?.[0]?.label ?? '-'
                  const displayPrice = product?.price ?? product?.sizes?.[0]?.price ?? 0

                  return (
                    <li
                      key={product.id}
                      data-pop
                      style={{ '--pop-delay': `${n * 65}ms` }}
                      className="w-full md:w-[calc(50%-0.375rem)] lg:w-[calc((100%-2rem)/3)]"
                    >
                      <Link
                        to={`/pesan?jenis=${product.id}`}
                        className={`card-hover flex h-full items-center gap-3 rounded-xl border border-primary p-3 text-primary md:rounded-2xl md:p-3.5 xl:gap-4 ${n % 2 ? 'bg-surface' : 'bg-white'}`}
                      >
                        <span className="contents md:hidden">
                          <PriceRowContent product={product} />
                        </span>
                        <span className="hidden w-full items-center gap-3 md:flex xl:gap-4">
                          <img
                            src={product?.image ?? '/img/harga-cake.webp'}
                            alt=""
                            onError={(e) => {
                              e.currentTarget.onerror = null
                              e.currentTarget.src = '/img/harga-cake.webp'
                            }}
                            className="size-20 shrink-0 rounded-xl object-cover xl:size-[120px]"
                          />
                          <span className="min-w-0 flex-1">
                            <span className="block text-base leading-6 font-semibold text-accent xl:text-xl">
                              {product?.name ?? '-'}
                            </span>
                            <span className="block">{displaySize}</span>
                            <span className="mt-2 block text-accent xl:mt-3">Mulai dari</span>
                            <span className="block text-lg font-extrabold xl:text-xl">{rupiah(displayPrice)}</span>
                          </span>
                          <svg width="14" height="18" viewBox="0 0 14 18" className="shrink-0 fill-accent">
                            <path d="M0 0v18l14-9Z" />
                          </svg>
                        </span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 text-white">
        <Arrow dir="prev" disabled={safePage === 0} onClick={() => go(-1)} />
        <span aria-live="polite" className="min-w-12 text-center font-bold">
          {safePage + 1} / {pages.length}
        </span>
        <Arrow dir="next" disabled={safePage === pages.length - 1} onClick={() => go(1)} />
      </div>
    </div>
  )
}