import { rupiah } from '../data/format.js'

export function PriceRowContent({ product }) {
  return (
    <>
      <img
        src={product.image ?? '/img/harga-cake.webp'}
        alt=""
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = '/img/harga-cake.webp'
        }}
        className="size-[52px] shrink-0 rounded-xl object-cover"
      />
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-accent">{product.name}</span>
        <span className="block text-xs text-accent">{product.size}</span>
      </span>
      <span className="text-right">
        <span className="block text-xs text-accent">Mulai dari</span>
        <span className="block text-base font-extrabold">{rupiah(product.price)}</span>
      </span>
    </>
  )
}
