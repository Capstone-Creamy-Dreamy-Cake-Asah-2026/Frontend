import { rupiah } from '../data/format.js'

export function PriceRowContent({ product }) {
  const displaySize = product?.size ?? product?.sizes?.[0]?.label ?? '-'
  const displayPrice = product?.price ?? product?.sizes?.[0]?.price ?? 0

  return (
    <>
      <img
        src={product?.image ?? '/img/harga-cake.webp'}
        alt=""
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = '/img/harga-cake.webp'
        }}
        className="size-[52px] shrink-0 rounded-xl object-cover"
      />
      <span className="min-w-0 flex-1">
        <span className="block font-bold text-accent">{product?.name ?? '-'}</span>
        <span className="block text-xs text-accent">{displaySize}</span>
      </span>
      <span className="text-right">
        <span className="block text-xs text-accent">Mulai dari</span>
        <span className="block text-base font-extrabold">{rupiah(displayPrice)}</span>
      </span>
    </>
  )
}