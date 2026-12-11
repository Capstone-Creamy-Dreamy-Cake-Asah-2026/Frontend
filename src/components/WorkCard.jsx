import { Link } from 'react-router-dom'
import { rupiah } from '../data/format.js'

// Komponen kartu karya: varian default & hover (harga + tombol), sesuai Figma
export default function WorkCard({ work, className = '' }) {
  return (
    <article className={`card-hover group relative flex flex-col rounded-2xl border border-primary bg-white p-2 text-center xl:p-3.5 ${className}`}>
      <div className="relative aspect-square overflow-hidden rounded-xl border border-primary">
        <img src={work.image} alt={work.name} loading="lazy" className="size-full object-cover" />
        <div className="absolute inset-0 hidden bg-black/25 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100 md:block">
          <p className="absolute top-3.5 left-3.5 text-xl font-bold text-white">{rupiah(work.price)}</p>
          <Link
            to={`/pesan?jenis=${encodeURIComponent(work.productId || '')}&tipe=${encodeURIComponent(work.size || work.type || '')}&ref=${encodeURIComponent(work.name)}&foto=${encodeURIComponent(work.image || '')}`}
            className="btn-secondary absolute right-3 bottom-3 z-10 px-4 lg:px-6"
          >
            Pesan desain serupa
          </Link>
        </div>
      </div>
      <h3 className="mt-3 text-sm font-bold md:text-xl">
        {/* after:inset-0 membuat seluruh kartu bisa diklik ke halaman detail */}
        <Link to={`/galeri/${work.id}`} className="after:absolute after:inset-0 after:rounded-2xl">{work.name}</Link>
      </h3>
      <p className="text-xs text-primary-hover md:text-sm">{work.meta}</p>
    </article>
  )
}
