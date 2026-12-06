import pagerNext from '../../assets/admin/pager-next.svg';
import pagerPrev from '../../assets/admin/pager-prev.svg';

const buttonClass =
  'flex size-8 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-accent bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed';

export default function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  itemLabel = 'pesanan',
  pageCount = Math.ceil(total / pageSize),
}) {
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-[18px] gap-y-3">
      <p className="text-xs font-bold leading-[1.45] text-white sm:text-sm">
        Menampilkan {from}–{to} dari {total} {itemLabel}
      </p>
      <nav aria-label={`Paginasi ${itemLabel}`} className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Halaman sebelumnya"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={buttonClass}
        >
          <img alt="" src={pagerPrev} className="size-4" />
        </button>
        <p className="whitespace-nowrap text-xs font-semibold text-white sm:text-sm" aria-live="polite">
          {page} / {pageCount}
        </p>
        <button
          type="button"
          aria-label="Halaman berikutnya"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          className={buttonClass}
        >
          <img alt="" src={pagerNext} className="size-4" />
        </button>
      </nav>
    </div>
  );
}