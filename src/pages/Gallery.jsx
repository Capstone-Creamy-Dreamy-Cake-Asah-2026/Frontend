import { useState } from 'react'
import PageShell from '../components/PageShell.jsx'
import WorkCard from '../components/WorkCard.jsx'
import { works } from '../data/works.js'

const types = [...new Set(works.map((w) => w.type))]
const selectWrap = 'relative min-w-0 flex-1 lg:w-[172px] lg:flex-none xl:w-[228px]'
const select = 'w-full cursor-pointer appearance-none rounded-full bg-white py-3 pl-4 pr-10 text-accent outline-none focus:ring-2 focus:ring-accent'

function ChevronDown() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-accent"
    >
      <path d="M5 7.5L10 12.5L15 7.5" />
    </svg>
  )
}

export default function Gallery() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('')
  const [type, setType] = useState('')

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
        <div className="flex gap-3">
          <div className={selectWrap}>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Urutkan" className={select}>
              <option value="">Urutkan berdasarkan</option>
              <option value="newest">Tanggal terbaru</option>
              <option value="oldest">Tanggal terlama</option>
            </select>
            <ChevronDown />
          </div>
          <div className={selectWrap}>
            <select value={type} onChange={(e) => setType(e.target.value)} aria-label="Filter jenis kue" className={select}>
              <option value="">Semua jenis kue</option>
              {types.map((t) => <option key={t}>{t}</option>)}
            </select>
            <ChevronDown />
          </div>
        </div>
      </div>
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
    </PageShell>
  )
}