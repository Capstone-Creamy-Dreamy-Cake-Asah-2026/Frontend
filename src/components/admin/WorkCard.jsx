import { formatRupiah } from '../../utils/formatRupiah';

export default function WorkCard({
  title,
  detail,
  image,
  price,
  onEdit,
  onDelete,
  className = '',
}) {
  return (
    <li>
      <article
        onClick={onEdit}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onEdit?.();
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`Edit karya ${title}`}
        className={`card-hover group relative flex h-full cursor-pointer flex-col rounded-2xl border border-primary bg-white p-2 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:p-3.5 ${className}`}
      >
        <div className="relative aspect-square overflow-hidden rounded-xl border border-primary bg-surface">
          <img
            src={image}
            alt={title}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/img/harga-cake.webp';
            }}
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {/* Overlay hover khusus desktop (md+); di mobile tersembunyi agar kartu bersih */}
          <div className="absolute inset-0 hidden flex-col justify-between bg-black/30 p-3 opacity-0 transition-opacity md:flex md:group-focus-within:opacity-100 md:group-hover:opacity-100">
            <div className="flex items-start justify-between">
              {price != null ? (
                <p className="text-base font-bold text-white drop-shadow-xs md:text-xl">
                  {formatRupiah(price)}
                </p>
              ) : (
                <span />
              )}
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit?.();
                }}
                title="Edit karya"
                aria-label={`Edit karya ${title}`}
                className="grid size-9 cursor-pointer place-items-center rounded-full border border-primary bg-white text-primary shadow-sm transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" />
                </svg>
              </button>

              {onDelete && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete();
                  }}
                  title="Hapus karya"
                  aria-label={`Hapus karya ${title}`}
                  className="grid size-9 cursor-pointer place-items-center rounded-full bg-accent text-white shadow-sm transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M3 6h18" />
                    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <line x1="10" y1="11" x2="10" y2="17" />
                    <line x1="14" y1="11" x2="14" y2="17" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        <h3 className="mt-3 line-clamp-1 text-sm font-bold text-primary md:text-xl">
          {title}
        </h3>
        {detail && (
          <p className="mt-0.5 line-clamp-1 text-xs text-primary-hover md:text-sm">
            {detail}
          </p>
        )}
      </article>
    </li>
  );
}