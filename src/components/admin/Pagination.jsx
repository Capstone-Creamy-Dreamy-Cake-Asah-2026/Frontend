import pagerNext from "../../assets/admin/pager-next.svg";
import pagerPrev from "../../assets/admin/pager-prev.svg";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Mobile: teks tengah dengan tanda ‹ › . Desktop: baris dengan tombol bulat berikon.
const navButtonClass =
  "flex cursor-pointer items-center justify-center text-base leading-none text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50 lg:size-8 lg:overflow-hidden lg:rounded-2xl lg:border lg:border-accent lg:bg-white";

export default function Pagination({
  page,
  pageSize,
  total = 0,
  onPageChange,
  itemLabel = "pesanan",
  pageCount = Math.ceil(total / pageSize),
}) {
  const safePageCount = Math.max(1, pageCount || 1);
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);

  return (
    <div className="flex flex-col items-center gap-1.5 text-center lg:flex-row lg:flex-wrap lg:justify-between lg:gap-x-[18px] lg:gap-y-3 lg:text-left">
      <p className="text-xs leading-[normal] text-white lg:text-sm lg:font-bold lg:leading-[1.45]">
        Menampilkan {from}–{to} dari {total} {itemLabel}
      </p>
      <nav
        aria-label={`Paginasi ${itemLabel}`}
        className="flex items-center gap-4 lg:gap-2"
      >
        <button
          type="button"
          aria-label="Halaman sebelumnya"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={navButtonClass}
        >
          <span aria-hidden="true" className="lg:hidden">
            <ChevronLeft />
          </span>
          <img alt="" src={pagerPrev} className="hidden size-4 lg:block" />
        </button>
        <p
          className="whitespace-nowrap text-base leading-[normal] text-white lg:text-sm lg:font-semibold"
          aria-live="polite"
        >
          {page} / {safePageCount}
        </p>
        <button
          type="button"
          aria-label="Halaman berikutnya"
          disabled={page >= safePageCount}
          onClick={() => onPageChange(page + 1)}
          className={navButtonClass}
        >
          <span aria-hidden="true" className="lg:hidden">
            <ChevronRight />
          </span>
          <img alt="" src={pagerNext} className="hidden size-4 lg:block" />
        </button>
      </nav>
    </div>
  );
}
