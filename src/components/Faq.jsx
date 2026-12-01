import { useState } from 'react'

const items = [
  ['Apakah semua kue dibuat custom?', 'Ya. Kue dibuat sesuai permintaan. Karya di portofolio dapat menjadi referensi desainmu.'],
  ['Bagaimana harga custom ditentukan?', 'Harga mengikuti ukuran dan detail desain. Admin mengonfirmasi harga final sebelum kamu membayar.'],
  ['Apakah desain bisa sama persis dengan referensi?', 'Desain referensi menjadi inspirasi, hasil tidak akan sama persis.'],
  ['Bisakah pesanan diambil sendiri?', 'Bisa. Self pickup direkomendasikan untuk menjaga kue aman dalam perjalanan.'],
  ['Apa yang sudah termasuk ke dalam pesanan?', 'Pesanan mendapatkan lilin spiral dan pisau kecil. Biaya pengiriman tidak termasuk harga kue.'],
]

export default function Faq() {
  const [open, setOpen] = useState(null) // semua tertutup di awal

  return (
    <ul className="space-y-3 md:space-y-4">
      {items.map(([q, a], i) => {
        const isOpen = open === i
        return (
          <li key={q} className="rounded-2xl bg-white text-accent">
            <button type="button" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 px-4 py-4 text-left font-bold md:px-6 md:text-xl">
              {q}
              <svg width="16" height="10" viewBox="0 0 16 10" fill="none" stroke="currentColor" strokeWidth="2.5" className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                <path d="M1 1l7 7 7-7" />
              </svg>
            </button>
            <div id={`faq-${i}`} inert={!isOpen} className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="px-4 pb-4 text-xs md:px-6 md:text-base">{a}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
