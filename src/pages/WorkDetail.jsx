import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import DotBand from '../components/DotBand.jsx'
import PageShell from '../components/PageShell.jsx'
import WorkCard from '../components/WorkCard.jsx'
import { SkeletonDetail } from '../components/LoadingSkeleton.jsx'
import { fetchPortfolioById, fetchPortfolios } from '../services/portfolioService.js'
import { rupiah } from '../data/format.js'

export default function WorkDetail() {
  const { id } = useParams()
  const [work, setWork] = useState(null)
  const [others, setOthers] = useState([])
  const [activeImage, setActiveImage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadDetail() {
      try {
        setLoading(true)
        const [detailData, allPortfolios] = await Promise.all([
          fetchPortfolioById(id),
          fetchPortfolios(),
        ])

        if (!isMounted) return

        const selected = detailData || allPortfolios.find((w) => w.id === id) || allPortfolios[0] || null
        setWork(selected)
        setActiveImage(selected?.image || '')
        setOthers(
          allPortfolios.filter((w) => w.id !== selected?.id).slice(0, 4)
        )
        setError('')
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Gagal memuat detail karya.')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadDetail()
    return () => {
      isMounted = false
    }
  }, [id])

  if (loading) {
    return (
      <PageShell crumbs={[['Galeri Karya', '/galeri'], ['Memuat...']]}>
        <SkeletonDetail />
      </PageShell>
    )
  }

  if (error || !work) {
    return (
      <PageShell crumbs={[['Galeri Karya', '/galeri'], ['Tidak ditemukan']]}>
        <p className="panel text-center text-red-600">{error || 'Karya tidak ditemukan.'}</p>
      </PageShell>
    )
  }

  const parsedDate = work.date ? new Date(`${work.date}T00:00`) : null
  const date = parsedDate && !Number.isNaN(parsedDate.getTime())
    ? parsedDate.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    : '-'

  const details = [
    ['Dibuat', date],
    ['Jenis kue', work.type],
    ['Ukuran', work.size],
    ['Base cake', work.base],
    ['Rasa', work.flavour],
  ]

  const galleryThumbs = work.images?.length
    ? work.images.slice(1, 5)
    : []

  return (
    <>
      <PageShell crumbs={[['Galeri Karya', '/galeri'], [work.name]]}>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,450px)_1fr] lg:gap-14">
          <div className="mx-auto w-full max-w-md lg:max-w-none">
            <div data-pop style={{ '--pop-delay': '90ms' }} className="relative">
              <img
                src={activeImage || work.image}
                alt={work.name}
                className="aspect-square w-full rounded-2xl border-2 border-accent object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-semibold">
                {work.type}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-4 gap-3">
              {galleryThumbs.map((imgUrl, i) => (
                <button
                  key={`${imgUrl}-${i}`}
                  type="button"
                  onClick={() => setActiveImage(imgUrl)}
                  data-pop
                  style={{ '--pop-delay': `${140 + i * 55}ms` }}
                  className={`cursor-pointer overflow-hidden rounded-xl border-2 ${
                    (activeImage || work.image) === imgUrl ? 'border-primary' : 'border-accent'
                  }`}
                >
                  <img src={imgUrl} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h1 data-pop style={{ '--pop-delay': '110ms' }} className="title-page">{work.name}</h1>
            <p data-pop style={{ '--pop-delay': '160ms' }} className="mt-3">Harga realisasi</p>
            <p data-pop style={{ '--pop-delay': '190ms' }} className="border-b border-blush pb-3 text-3xl font-extrabold text-accent md:text-[40px]">{rupiah(work.price)}</p>
            <h2 data-pop style={{ '--pop-delay': '230ms' }} className="my-3 text-base font-bold">Detail kue</h2>
            <dl data-pop style={{ '--pop-delay': '270ms' }} className="space-y-1 rounded-2xl border border-accent bg-white p-5">
              {details.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[8rem_1fr] text-accent"><dt className="font-bold">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <ul data-pop style={{ '--pop-delay': '320ms' }} className="my-4 space-y-1">
              <li>✓ Gratis lilin spiral & pisau kecil</li>
              <li>✓ Kue difotokan dulu sebelum dikirim</li>
            </ul>
            <div data-pop style={{ '--pop-delay': '370ms' }} className="flex flex-col gap-3 sm:flex-row">
              <Link to={`/pesan?jenis=${encodeURIComponent(work.productId || '')}&tipe=${encodeURIComponent(work.size || work.type || '')}&ref=${encodeURIComponent(work.name)}&foto=${encodeURIComponent(work.image || '')}`} className="btn-primary">Pesan Desain Serupa</Link>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => window.dispatchEvent(new CustomEvent('open-chat', {
                  detail: {
                    imageUrl: activeImage || work.image,
                    name: work.name,
                  },
                }))}
              >
                Tanya Creemy
              </button>
            </div>
            <div data-pop style={{ '--pop-delay': '420ms' }} className="mt-4 rounded-lg border-l-4 border-accent bg-soft p-4">
              <p className="text-accent">Catatan: Tulisan, warna, dan ukuran bisa dikustom ulang.</p>
              <p className="mt-1">Ini adalah galeri karya, bukan produk siap beli. Harga pesanan baru perlu ditinjau admin sesuai ukuran dan detail desain.</p>
            </div>
          </div>
        </div>
      </PageShell>
      <DotBand down />
      <section className="container-page pb-12" data-reveal>
        <h2 className="title-page mb-5">Inspirasi kue lainnya</h2>
        <ul className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {others.map((w, i) => (
            <li key={w.id} data-pop style={{ '--pop-delay': `${i * 75}ms` }}>
              <WorkCard work={w} className="h-full" />
            </li>
          ))}
        </ul>
        <div data-pop style={{ '--pop-delay': '280ms' }} className="mt-6 text-center">
          <Link to="/galeri" className="btn-primary w-full md:w-auto">Lihat Semua Karya <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </>
  )
}