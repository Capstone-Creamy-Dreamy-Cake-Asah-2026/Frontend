import rightArrow from "../../assets/admin/right-arrow.svg";
import StatusChip from "./StatusChip";

const columns = [
  { label: "ID PESANAN", width: "w-[16%]" },
  { label: "NAMA", width: "w-[14%]" },
  { label: "JENIS KUE", width: "w-[24%]" },
  { label: "JADWAL AMBIL", width: "w-[19%]" },
  { label: "STATUS", width: "w-[19%]", center: true },
  { label: "AKSI", width: "w-[8%]", center: true },
];

// Desktop lebar (xl+): tabel di dalam panel burgundy. Mobile & tablet/laptop kecil (<xl): kartu pesanan.
export default function RecentOrdersTable({ title, orders, onViewOrder }) {
  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 xl:block xl:rounded-xl xl:border-0 xl:bg-primary xl:p-0">
      <h2 className="text-lg font-bold leading-[normal] text-primary xl:p-4 xl:text-xl xl:leading-[1.45] xl:text-white">
        {title}
      </h2>

      {/* Tampilan Kartu (< 1280px / di bawah xl agar tidak sesak di layar laptop 13-14 inci) */}
      <ul className="admin-stagger flex flex-col gap-2.5 xl:hidden">
        {orders.map((order, index) => (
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
                className="shrink-0 cursor-pointer text-xs font-bold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Lihat detail&nbsp;&nbsp;›
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Tampilan Tabel (xl ke atas) */}
      <div className="hidden overflow-x-auto rounded-xl border border-primary bg-white xl:block">
        <table className="w-full min-w-[760px] table-auto border-collapse text-sm leading-[1.45] text-primary">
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
            {orders.map((order, index) => (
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
                  className="max-w-[140px] truncate px-4 py-3.5"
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
