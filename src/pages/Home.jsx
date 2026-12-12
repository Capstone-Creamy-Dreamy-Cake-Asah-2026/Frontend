import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import DotBand from '../components/DotBand.jsx'
import Faq from '../components/Faq.jsx'
import PriceCarousel from '../components/PriceCarousel.jsx'
import WorkCard from '../components/WorkCard.jsx'
import { Skeleton } from '../components/LoadingSkeleton.jsx'
import { useOrder } from '../context/order.js'
import { works as fallbackWorks } from '../data/works.js'
import { fetchPortfolios } from '../services/portfolioService.js'
import heroPhoto from '../assets/hero-photo.jpg'

const steps = [
  'Pilih Jenis Cake dan Ukuran',
  'Kirim Desain Referensi',
  'Tunggu Admin Konfirmasi Harga',
  'Bayar dan Tunggu Kue Selesai',
]

const flavourShapePath =
  'M 0.015 0.50 ' +
  'C 0.015 0.20, 0.09 0.02, 0.22 0.02 ' +
  'C 0.275 0.02, 0.305 0.095, 0.36 0.095 ' +
  'C 0.415 0.095, 0.445 0.02, 0.50 0.02 ' +
  'C 0.555 0.02, 0.585 0.095, 0.64 0.095 ' +
  'C 0.695 0.095, 0.725 0.02, 0.78 0.02 ' +
  'C 0.91 0.02, 0.985 0.20, 0.985 0.50 ' +
  'C 0.985 0.80, 0.91 0.98, 0.78 0.98 ' +
  'C 0.725 0.98, 0.695 0.905, 0.64 0.905 ' +
  'C 0.585 0.905, 0.555 0.98, 0.50 0.98 ' +
  'C 0.445 0.98, 0.415 0.905, 0.36 0.905 ' +
  'C 0.305 0.905, 0.275 0.98, 0.22 0.98 ' +
  'C 0.09 0.98, 0.015 0.80, 0.015 0.50 Z'

const reasons = [
  'Dibuat khusus untukmu, setiap kue dikerjakan by request sesuai ceritamu.',
  'Dibuat fresh setelah pesanan dikonfirmasi.',
  'Aman sampai tujuan, gratis perbaikan jika kue rusak saat dikirim driver kami.',
  'Gratis lilin spiral dan pisau kecil.',
]

const wavePath =
  'M0 23C0 23 52.1-12.4 106.8 4.6C140.1 14.9 173.4 51.2 200.5 106.4C248.9 205 351.7 182.3 393 146.9C427 117.7 471.7 63.7 521.8 42.8C585.9 15.9 673.1 18.3 734.3 73.4C768.1 103.9 807.7 143.7 838 167.1C875.3 195.9 942 204.3 1007.4 179.9C1045.3 165.8 1067.1 146.9 1107.7 117.7C1141.6 93.3 1194.6 101.8 1225 129.9C1265.1 167.1 1256.6 195.9 1313.7 206.7C1370.8 217.6 1440 195.9 1440 195.9V218H0Z'

const heroWaveEdge =
  'M 92 -30 ' +
  'C 75 40, 48 105, 20 140 ' +
  'C 175 210, 175 460, 20 530 ' +
  'C 175 600, 175 850, 20 920 ' +
  'C 45 945, 65 975, 78 1020'
const heroWaveClip = `${heroWaveEdge} L 78 985 L 1000 910 L 1000 -30 Z`

// 2 kubah awan bulat melengkung ke atas, simetris dengan cekungan di tengah (x = 500)
const mobileHeroWaveEdge =
  'M -20 935 ' +
  'C 35 935, 85 948, 120 965 ' +
  'C 175 845, 445 845, 500 965 ' +
  'C 555 845, 825 845, 880 965 ' +
  'C 915 948, 965 935, 1020 935'
const mobileHeroWaveClip = `M -20 -20 L 1020 -20 L 1020 935 C 965 935, 915 948, 880 965 C 825 845, 555 845, 500 965 C 445 845, 175 845, 120 965 C 85 948, 35 935, -20 935 Z`

const HERO_SLIDE_INTERVAL_MS = 10 * 1000 // Ganti ke 5 * 60 * 1000 untuk interval 5 menit

function Hero({ photos = [] }) {
  const slideList = photos.length > 0 ? photos : [heroPhoto]
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (slideList.length <= 1) return undefined

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideList.length)
    }, HERO_SLIDE_INTERVAL_MS)

    return () => clearInterval(timer)
  }, [slideList.length])

  const currentHeroPhoto = slideList[activeIndex % slideList.length] || heroPhoto

  return (
    <section className="relative overflow-hidden lg:h-[clamp(620px,67.78vw,878px)] lg:p-0">
      {/* Versi Mobile: Foto penuh di atas + tepi awan simetris di bawah */}
      <div className="hero-cloud-enter-mobile relative aspect-[390/335] w-full lg:hidden">
        <img
          key={currentHeroPhoto}
          src={currentHeroPhoto}
          alt="Korean cake bunga dengan pita pink"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = heroPhoto
          }}
          className="hero-photo-fade size-full object-cover object-center"
          style={{ clipPath: 'url(#mobile-hero-wave-shape)' }}
        />
        <svg
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="mobile-hero-wave-shape" clipPathUnits="objectBoundingBox">
              <path d={mobileHeroWaveClip} transform="scale(0.001)" />
            </clipPath>
          </defs>
          <path
            d={mobileHeroWaveEdge}
            fill="none"
            stroke="#7e2f36"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Versi Desktop: Foto bertepi awan + outline halus */}
      <div className="hero-cloud-enter-desktop absolute inset-y-0 right-0 hidden w-[45.3%] lg:block">
        <img
          key={currentHeroPhoto}
          src={currentHeroPhoto}
          alt="Korean cake bunga dengan pita pink"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = heroPhoto
          }}
          className="hero-photo-fade size-full object-cover object-center"
          style={{ clipPath: 'url(#hero-wave-shape)' }}
        />
        <svg
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="hero-wave-shape" clipPathUnits="objectBoundingBox">
              <path d={heroWaveClip} transform="scale(0.001)" />
            </clipPath>
          </defs>
          <path
            d={heroWaveEdge}
            fill="none"
            stroke="#7e2f36"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      <div className="container-page relative flex h-full flex-col justify-center px-5! pt-2 pb-5 lg:px-16! lg:pt-5! lg:pb-12! xl:px-[120px]!">
        <div className="hero-stagger text-center lg:max-w-[44%] lg:text-left xl:max-w-[564px]">
          <p className="font-bold lg:text-xl lg:leading-8">Rayakan Momen Spesial dengan</p>
          <h1 className="mt-1 font-display text-[40px] leading-tight sm:text-[48px] lg:mt-3 lg:text-5xl xl:text-[64px] xl:leading-[72px]">
            Creamy Dreamy Cake
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed lg:mt-6 lg:text-lg lg:font-medium xl:text-xl xl:leading-8">
            Custom Korean Cake, Bento Cake, dan Cupcake dengan bahan premium pilihan. Dibuat fresh
            setiap hari dengan penuh cinta untuk menyempurnakan hari bahagiamu.
          </p>
          <div className="mt-4 flex flex-col gap-2.5 md:flex-row md:items-center md:justify-center md:gap-4 lg:mt-7 lg:justify-start lg:gap-6">
            <Link to="/pesan" className="btn-primary">
              Custom Kue Sekarang
            </Link>
            <Link to="/galeri" className="btn-secondary">
              Lihat Karya Kami
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const { sponges, flavours } = useOrder()
  const [galleryWorks, setGalleryWorks] = useState(fallbackWorks)
  const [loadingGallery, setLoadingGallery] = useState(true)

  const heroPhotos = Array.from(
    new Set([
      heroPhoto,
      ...galleryWorks
        .map((work) => work.image || work.imageUrl || work.gambar || work.photo)
        .filter(Boolean),
    ]),
  )

  useEffect(() => {
    let isMounted = true

    async function loadHomePortfolios() {
      try {
        const data = await fetchPortfolios()
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setGalleryWorks(data)
        }
      } catch {
        // tetap gunakan fallbackWorks jika backend tidak aktif
      } finally {
        if (isMounted) setLoadingGallery(false)
      }
    }

    loadHomePortfolios()
    return () => {
      isMounted = false
    }
  }, [])

  const limitedWorks = galleryWorks.slice(0, 12)
  const orderedWorks =
    limitedWorks.length > 1
      ? [...limitedWorks.slice(1), ...limitedWorks.slice(0, 1)]
      : limitedWorks

  // Ulangi daftar karya jika jumlahnya < 6 agar marquee penuh selebar layar tanpa celah kosong
  const repeatCount =
    orderedWorks.length > 0 ? Math.max(1, Math.ceil(6 / orderedWorks.length)) : 1
  const marqueeWorks = Array.from({ length: repeatCount }, () => orderedWorks).flat()

  return (
    <>
      <Hero photos={heroPhotos} />
      <DotBand className="hero-dotband-enter relative z-10 mt-2 lg:-mt-[6.89vw] 2xl:-mt-[89px]" />

      <section id="galeri" className="scroll-mt-24 pt-2 pb-8 text-center" data-reveal>
        <div className="container-page">
          <h2 className="font-display text-[40px] leading-tight md:text-5xl">
            Setiap Kue Punya Cerita
          </h2>
          <p className="mx-auto max-w-[699px] md:text-xl md:leading-8 md:font-medium">
            Dibuat khusus sesuai momen dan keinginan pemesannya. Lihat sebagian karya kami dan
            temukan inspirasi untuk perayaanmu.
          </p>
        </div>
        {loadingGallery ? (
          <div
            role="status"
            aria-label="Memuat karya galeri"
            className="container-page mt-8 flex gap-3 overflow-hidden md:gap-4"
          >
            {Array.from({ length: 6 }, (_, index) => (
              <Skeleton
                key={index}
                className="h-[240px] w-[calc((100vw-3rem)/2)] max-w-[288px] shrink-0"
              />
            ))}
          </div>
        ) : (
          <div className="story-marquee relative -my-4 mt-8 w-full overflow-hidden py-4 md:mt-10">
            <div className="story-marquee-track">
              {[0, 1].map((copy) => (
                <ul
                  key={copy}
                  aria-hidden={copy === 1 ? 'true' : undefined}
                  className="flex shrink-0 gap-3 pr-3 md:gap-4 md:pr-4"
                >
                  {marqueeWorks.map((work, i) => (
                    <li
                      key={`${copy}-${i}-${work.id}`}
                      data-pop
                      style={{ '--pop-delay': `${(i % 6) * 80}ms` }}
                      className="w-[calc((100vw-3rem)/2)] max-w-[288px] shrink-0"
                    >
                      <WorkCard work={work} className="h-full" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        )}
        <div className="container-page mt-8">
          <Link to="/galeri" className="btn-primary max-w-full">
            Lihat Semua Karya <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section id="harga" className="text-white" data-reveal>
        <svg
          viewBox="0 0 1440 218"
          preserveAspectRatio="none"
          className="-mb-px block h-16 w-full fill-accent md:h-[16.67vw] md:max-h-[218px]"
          aria-hidden="true"
        >
          <path d={wavePath} />
        </svg>
        <div className="bg-accent">
          <div className="container-page">
            <h2 className="mb-6 text-center font-display text-[40px] leading-tight md:mb-9 md:text-5xl">
              Mulai dari Harga
            </h2>
            <PriceCarousel />
            <p className="pt-6 text-center text-xs font-medium md:pt-8 md:text-[15px]">
              Harga menyesuaikan ukuran dan detail desain custom. Harga final dikonfirmasi admin
              sebelum pembayaran.
            </p>
          </div>
        </div>
        <DotBand down topColor="#d94f5c" />
      </section>

      <section className="container-page py-6" data-reveal>
        <h2 className="mb-8 text-center font-display text-[40px] md:text-left md:text-5xl">
          Pilih Rasa Favoritmu
        </h2>
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-6 xl:gap-0">
          <div className="lg:w-[24.5%] lg:shrink-0">
            <h3 className="mb-6 text-center text-base font-bold md:text-2xl">Base Sponge Cake</h3>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-1">
              {sponges.map((s, index) => (
                <li
                  key={s.name}
                  data-pop
                  style={{ '--pop-delay': `${index * 65}ms` }}
                  className="group cursor-pointer text-center"
                >
                  <div className="photo-hover mx-auto aspect-[222/164] w-full max-w-[222px] overflow-hidden rounded-xl border border-primary bg-white transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-md">
                    <img
                      src={s.image}
                      alt={`Sponge ${s.name}`}
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/img/sponge.webp'
                      }}
                      className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-sm font-bold text-accent md:text-xl">{s.name}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1">
            <h3 className="mb-6 text-center text-base font-bold md:text-2xl">Cake Flavour</h3>
            <ul className="flex flex-wrap justify-center gap-x-3 gap-y-6 md:gap-x-4 md:gap-y-9">
              {flavours.map((f, index) => (
                <li
                  key={f.name}
                  data-pop
                  style={{ '--pop-delay': `${index * 65}ms` }}
                  className="flavour-card relative w-[calc((100%-1.5rem)/3)] text-center text-accent md:w-[calc((100%-4rem)/5)] md:max-w-[167px]"
                >
                  <div className="flavour-photo relative mx-auto aspect-[130/88] w-full max-w-[130px]">
                    <img
                      src={f.image}
                      alt=""
                      onError={(e) => {
                        e.currentTarget.onerror = null
                        e.currentTarget.src = '/img/flavour.webp'
                      }}
                      className="absolute inset-0 size-full object-cover"
                      style={{ clipPath: `url(#flavour-shape-${index})` }}
                    />
                    <svg
                      className="pointer-events-none absolute inset-0 size-full"
                      viewBox="0 0 1 1"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <clipPath id={`flavour-shape-${index}`} clipPathUnits="objectBoundingBox">
                          <path d={flavourShapePath} />
                        </clipPath>
                      </defs>
                      <path
                        d={flavourShapePath}
                        fill="none"
                        stroke="#7e2f36"
                        strokeWidth="1.5"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </div>
                  <p className="mt-2 text-xs font-bold md:mt-4 md:text-base">{f.name}</p>
                  <p className="text-[10px] md:text-xs">{f.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="cara-pesan"
        className="mt-8 scroll-mt-20 rounded-t-[32px] bg-primary py-10 md:rounded-t-[64px] md:py-[60px]"
        data-reveal
      >
        <div className="mx-auto max-w-[1104px] px-5">
          <h2 className="mb-6 text-center font-display text-[40px] text-white md:mb-4 md:text-[44px]">
            <span className="wavy">Cara Pesan</span>
          </h2>
          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((label, i) => (
              <li
                key={label}
                data-pop
                style={{ '--pop-delay': `${i * 90}ms` }}
                className="card-hover relative flex md:flex-col md:items-center"
              >
                <span className="hidden size-20 place-items-center rounded-full bg-accent font-display text-[40px] text-white md:relative md:z-10 md:grid">
                  {i + 1}.
                </span>
                <p className="flex w-full items-center gap-4 rounded-full bg-white p-3 font-bold md:-mt-10 md:min-h-[116px] md:flex-1 md:justify-center md:rounded-2xl md:px-8 md:pt-10 md:pb-4 md:text-center md:text-xl">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent font-display text-2xl text-white md:hidden">
                    {i + 1}.
                  </span>
                  {label}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="flex w-full flex-col lg:flex-row lg:items-stretch" data-reveal>
        <img
          src="/img/why-choose.webp"
          alt="Kue ulang tahun tema putri duyung"
          loading="lazy"
          className="aspect-[551/733] max-h-[560px] w-full object-cover lg:max-h-none lg:w-[38.3%]"
        />
        <div className="flex flex-1 flex-col justify-center px-5 py-10 md:px-10 xl:pr-[120px] xl:pl-[88px]">
          <h2 className="mb-6 text-center font-display text-3xl md:text-5xl lg:text-left">
            Kenapa Pilih Creamy Dreamy?
          </h2>
          <ol className="space-y-4">
            {reasons.map((r, i) => (
              <li
                key={r}
                data-pop
                style={{ '--pop-delay': `${i * 90}ms` }}
                className="flex items-center gap-4 rounded-full bg-primary p-3 text-white md:min-h-28 md:p-4 md:pr-8"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface font-display text-2xl text-primary md:size-20 md:text-[40px]">
                  {i + 1}.
                </span>
                <p className="text-sm font-semibold md:text-base md:font-bold">{r}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="scroll-mt-16 bg-primary" data-reveal>
        <div className="container-page flex flex-col gap-6 py-10 lg:flex-row-reverse lg:gap-[68px] lg:py-[120px]">
          <div className="text-center text-surface lg:w-[296px] lg:shrink-0 lg:text-left">
            <h2 className="font-display text-[40px] leading-none md:text-[52px]">
              Masih ada pertanyaan?
            </h2>
            <p className="mt-4 md:text-[17px] md:leading-6">
              Beberapa hal yang sering ditanyakan sebelum memesan kue custom.
            </p>
          </div>
          <div className="flex-1">
            <Faq />
          </div>
        </div>
      </section>
    </>
  )
}