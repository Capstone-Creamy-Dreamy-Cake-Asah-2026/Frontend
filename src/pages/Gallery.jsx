import { useEffect, useState } from 'react'
import DropdownSelect from '../components/DropdownSelect.jsx'
import PageShell from '../components/PageShell.jsx'
import WorkCard from '../components/WorkCard.jsx'
import { fetchPortfolios } from '../services/portfolioService.js'
import downArrow from '../assets/admin/down-arrow.svg'

const sortOptions = [
  { value: '', label: 'Urutkan berdasarkan' },
  { value: 'newest', label: 'Tanggal terbaru' },
  { value: 'oldest', label: 'Tanggal terlama' },
]
const selectWrap = 'min-w-0 flex-1 lg:w-[172px] lg:flex-none xl:w-[228px]'
const selectButton = 'flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-full bg-white py-3 pl-4 pr-3.5 text-xs text-accent outline-none focus-visible:ring-2 focus-visible:ring-accent sm:text-sm'

export default function Gallery() {
  const [works, setWorks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('')
  const [type, setType] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadPortfolios() {
      try {
        setLoading(true)
        const data = await fetchPortfolios()
        if (isMounted) {
          setWorks(data)
          setError('')
        }
      } catch (err) {
        if (isMounted) {
          setError(err.response?.data?.message || 'Gagal memuat galeri karya.')
        }
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    loadPortfolios()
    return () => {
      isMounted = false
    }
  }, [])

  const types = [...new Set(works.map((w) => w.type).filter(Boolean))]
  const typeOptions = [
    { value: '', label: 'Semua jenis kue' },
    ...types.map((t) => ({ value: t, label: t })),
  ]

  const shown = works
    .filter((w) => (!type || w.type === type) && `${w.name} ${w.meta}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => (sort ? (sort === 'newest' ? 1 : -1) * b.date.localeCompare(a.date) : 0))

  return (
    <PageShell crumbs={[['Galeri Karya']]}>
      <h1 className="title-page">Galeri Karya</h1>
      <p className="mb-5 text-accent md:text-xl">Setiap kue punya cerita. Temukan inspirasi untuk momen manismu di sini.</p>
      <div className="flex flex-col gap-3 rounded-3xl bg-primary p-3 lg:flex-row lg:rounded-full lg:p-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama, warna, atau tema favorit…"
          aria-label="Cari karya"
          className="min-w-0 flex-1 rounded-full bg-white px-5 py-3 outline-none placeholder:text-accent focus:ring-2 focus:ring-accent"
        />
        <div className="flex min-w-0 flex-col gap-2.5 min-[380px]:flex-row sm:gap-3">
          <DropdownSelect
            label="Urutkan"
            value={sort}
            options={sortOptions}
            onChange={setSort}
            wrapperClassName={selectWrap}
            buttonClassName={selectButton}
            menuClassName="border-accent/40"
            renderIcon={(open) => (
              <img
                alt=""
                src={downArrow}
                className={`size-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
              />
            )}
          />
          <DropdownSelect
            label="Filter jenis kue"
            value={type}
            options={typeOptions}
            onChange={setType}
            wrapperClassName={selectWrap}
            buttonClassName={selectButton}
            menuClassName="border-accent/40"
            renderIcon={(open) => (
              <img
                alt=""
                src={downArrow}
                className={`size-5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
              />
            )}
          />
        </div>
      </div>

      {loading ? (
        <p className="panel mt-6 text-center">Memuat galeri karya...</p>
      ) : error ? (
        <p className="panel mt-6 text-center text-red-600">{error}</p>
      ) : (
        <>
          <p className="my-3 text-right text-xs text-accent md:text-sm">{shown.length} dari {works.length} kue ditampilkan</p>
          {shown.length ? (
            <ul data-reveal className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
              {shown.map((w, i) => (
                <li key={w.id} data-pop style={{ '--pop-delay': `${(i % 8) * 65}ms` }}>
                  <WorkCard work={w} className="h-full" />
                </li>
              ))}
            </ul>
          ) : (
            <p className="panel text-center">Belum ada kue yang cocok. Coba kata kunci lain.</p>
          )}
        </>
      )}
    </PageShell>
  )
}