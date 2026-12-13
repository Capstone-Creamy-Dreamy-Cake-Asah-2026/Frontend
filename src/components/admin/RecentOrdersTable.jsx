import { useState } from "react";
import rightArrow from "../../assets/admin/right-arrow.svg";
import StatusChip from "./StatusChip";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGE_SIZE = 4;

const columns = [
  { label: "ID PESANAN", width: "w-[16%]" },
  { label: "NAMA", width: "w-[14%]" },
  { label: "JENIS KUE", width: "w-[24%]" },
  { label: "JADWAL AMBIL", width: "w-[19%]" },
  { label: "STATUS", width: "w-[19%]", center: true },
  { label: "AKSI", width: "w-[8%]", center: true },
];

// Desktop lebar (xl+): tabel di dalam panel burgundy. Mobile & tablet/laptop kecil (<xl): kartu pesanan.
export default function RecentOrdersTable({ title, orders = [], onViewOrder }) {
  const [page, setPage] = useState(0);

  const totalPages = Math.max(1, Math.ceil(orders.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages - 1);

  const startIdx = currentPage * PAGE_SIZE;
  const visibleOrders = orders.slice(startIdx, startIdx + PAGE_SIZE);

  const canPrev = currentPage > 0;
  const canNext = currentPage < totalPages - 1;

  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-primary bg-white px-3.75 py-4 xl:block xl:rounded-xl xl:border-0 xl:bg-primary xl:p-0">
      {/* Header: Judul + Tombol Kiri/Kanan + Lihat Semua */}
      <div className="flex flex-wrap items-center justify-between gap-2 xl:p-4">
        <h2 className="text-lg font-bold leading-[normal] text-primary xl:text-xl xl:leading-[1.45] xl:text-white">
          {title}
        </h2>

        <div className="flex items-center gap-2">
          {orders.length > PAGE_SIZE && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={!canPrev}
                onClick={() => setPage(currentPage - 1)}
                aria-label="Pesanan sebelumnya"
                className="grid size-7 cursor-pointer place-items-center rounded-full border border-primary bg-white text-sm font-bold text-primary transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 xl:border-white/40 xl:bg-white/10 xl:text-white xl:hover:bg-white/20"
              >
                <ChevronLeft />
              </button>
              <span className="px-1 text-xs font-semibold text-primary xl:text-white">
                {currentPage + 1}/{totalPages}
              </span>
              <button
                type="button"
                disabled={!canNext}
                onClick={() => setPage(currentPage + 1)}
                aria-label="Pesanan berikutnya"
                className="grid size-7 cursor-pointer place-items-center rounded-full border border-primary bg-white text-sm font-bold text-primary transition hover:bg-surface disabled:cursor-not-allowed disabled:opacity-40 xl:border-white/40 xl:bg-white/10 xl:text-white xl:hover:bg-white/20"
              >
                <ChevronRight />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tampilan Kartu (< 1280px / di bawah xl agar tidak sesak di layar laptop 13-14 inci) */}
      <ul className="admin-stagger flex flex-col gap-2.5 xl:hidden">
        {visibleOrders.map((order, index) => (
          <li
            key={`${order.id}-${index}`}
            className="flex flex-col gap-1.5 rounded-xl border border-primary bg-white px-3.5 py-3 leading-[normal]"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="min-w-0 truncate text-sm font-bold text-primary">
                {order.mobile.id}
              </p>
              <div className="shrink-0">
                <StatusChip status={order.status} />
              </div>
            </div>
            <p className="text-sm font-medium text-primary">
              {order.mobile.summary}
            </p>
            <div className="mt-0.5 flex items-center justify-between gap-2">
              <p className="text-xs text-accent">{order.pickup}</p>
              <button
                type="button"
                onClick={() => onViewOrder?.(order.id)}
                aria-label={`Lihat detail pesanan ${order.mobile.id}`}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs font-bold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span>Lihat detail</span>
                <ChevronRight aria-hidden="true" className="size-3.5 shrink-0" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Tampilan Tabel (xl ke atas) */}
      <div className="hidden overflow-x-auto rounded-xl border border-primary bg-white xl:block">
        <table className="w-full min-w-190 table-auto border-collapse text-sm leading-[1.45] text-primary">
          <caption className="sr-only">{title}</caption>
          <colgroup>
            {columns.map(({ label, width }) => (
              <col key={label} className={width} />
            ))}
          </colgroup>
          <thead>
            <tr className="border-b border-primary/10">
              {columns.map(({ label, center }) => (
                <th
                  key={label}
                  scope="col"
                  className={`whitespace-nowrap px-4 py-4 font-bold ${
                    center ? "text-center" : "text-left"
                  }`}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="admin-stagger divide-y divide-primary/10">
            {visibleOrders.map((order, index) => (
              <tr
                key={`${order.id}-${index}`}
                className="transition-colors hover:bg-primary/5"
              >
                <th
                  scope="row"
                  className="whitespace-nowrap px-4 py-3.5 text-left font-bold"
                >
                  {order.id}
                </th>
                <td
                  className="max-w-35 truncate px-4 py-3.5"
                  title={order.name}
                >
                  {order.name}
                </td>
                <td className="px-4 py-3.5 leading-snug">{order.cake}</td>
                <td className="whitespace-nowrap px-4 py-3.5">
                  {order.pickup}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-center">
                  <StatusChip status={order.status} />
                </td>
                <td className="px-4 py-3.5 text-center">
                  <button
                    type="button"
                    onClick={() => onViewOrder?.(order.id)}
                    aria-label={`Lihat detail pesanan ${order.id}`}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full p-1 transition hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    <img alt="" src={rightArrow} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
