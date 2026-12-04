import { Fragment } from 'react'
import { Link } from 'react-router-dom'

export default function PageShell({ crumbs, title, children }) {
  return (
    <div className="container-page pt-[88px] pb-12 lg:pt-[120px]">
      <nav aria-label="Breadcrumb" data-pop style={{ '--pop-delay': '0ms' }} className="mb-6 flex flex-wrap gap-2 text-xs md:text-sm">
        <Link to="/" className="text-accent hover:underline">Beranda</Link>
        {crumbs.map(([label, to]) => (
          <Fragment key={label}>
            <span className="text-accent">›</span>
            {to ? <Link to={to} className="text-accent hover:underline">{label}</Link> : <span className="font-bold">{label}</span>}
          </Fragment>
        ))}
      </nav>
      {title && <h1 data-pop style={{ '--pop-delay': '60ms' }} className="title-page mb-6">{title}</h1>}
      {children}
    </div>
  )
}
