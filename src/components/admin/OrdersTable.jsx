import eyeFilled from "../../assets/admin/eye-filled.svg";
import StatusChip from "./StatusChip";

const columns = [
  { label: "ID PESANAN", width: "w-[14%]" },
  { label: "NAMA", width: "w-[14%]" },
  { label: "JENIS KUE", width: "w-[20%]" },
  { label: "JADWAL AMBIL", width: "w-[17%]" },
  { label: "STATUS", width: "w-[15%]", center: true },
  { label: "TOTAL", width: "w-[13%]", center: true },
  { label: "AKSI", width: "w-[7%]", center: true },
];

// Mobile: daftar kartu pesanan. Desktop: tabel.
export default function OrdersTable({
  orders = [],
  onViewOrder,
  statusSort = "none",
  onToggleStatusSort,
}) {
  if (orders.length === 0) {
    return (
      <div className="rounded-xl border border-primary bg-white px-4 py-10 text-center text-sm font-medium text-primary lg:rounded-2xl">
        Belum ada pesanan yang sesuai dengan filter.
      </div>
    );
  }

  return (
    <>
      <ul className="admin-stagger flex flex-col gap-2.5 lg:hidden">
        {orders.map((order, index) => (
          <li
            key={`${order.mobile?.id ?? order.id}-${index}`}
            className="flex flex-col gap-1.5 rounded-xl border border-primary bg-white px-3.5 py-3 leading-[normal]"
          >
            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 text-sm font-bold text-primary">
                {order.mobile?.id ?? order.id}
              </p>
              <StatusChip status={order.status} />
            </div>
            <p className="text-sm font-medium text-primary">
              {order.mobile?.summary ?? `${order.name} • ${order.cake}`}
            </p>
            <p className="text-xs text-accent">
              {order.mobile?.schedule ??
                `${order.pickupDate} • ${order.pickupTime}`}
            </p>
            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 text-sm font-bold text-primary">
                {order.mobile?.total ?? order.total ?? "-"}
              </p>
              <button
                type="button"
                onClick={() => onViewOrder?.(order.id)}
                aria-label={`Lihat detail pesanan ${order.mobile?.id ?? order.id}`}
                className="shrink-0 cursor-pointer whitespace-nowrap text-xs font-bold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Lihat detail&nbsp;&nbsp;›
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-2xl border border-primary bg-white lg:block">
        <table className="w-full min-w-215 table-auto border-separate border-spacing-x-2 border-spacing-y-3 text-sm leading-[1.45] text-primary">
          <caption className="sr-only">Daftar semua pesanan</caption>
          <colgroup>
            {columns.map(({ label, width }) => (
              <col key={label} className={width} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {columns.map(({ label, center }) => {
                const isStatusCol = label === "STATUS" && onToggleStatusSort;
                return (
                  <th
                    key={label}
                    scope="col"
                    aria-sort={
                      isStatusCol
                        ? statusSort === "asc"
                          ? "ascending"
                          : statusSort === "desc"
                            ? "descending"
                            : "none"
                        : undefined
                    }
                    className={`whitespace-nowrap p-2.5 font-bold ${center ? "text-center" : "text-left"}`}
                  >
                    {isStatusCol ? (
                      <button
                        type="button"
                        onClick={onToggleStatusSort}
                        aria-label="Urutkan berdasarkan status"
                        className="inline-flex cursor-pointer items-center justify-center gap-1 font-bold text-primary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <span>{label}</span>
                        <span aria-hidden="true" className="text-xs">
                          {statusSort === "asc"
                            ? "↑"
                            : statusSort === "desc"
                              ? "↓"
                              : "↕"}
                        </span>
                      </button>
                    ) : (
                      label
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="admin-stagger">
            {orders.map((order, index) => (
              <tr key={`${order.id}-${index}`}>
                <th
                  scope="row"
                  className="whitespace-nowrap p-2.5 text-left font-bold"
                >
                  {order.id}
                </th>
                <td className="wrap-break-word p-2.5">{order.name}</td>
                <td className="wrap-break-word p-2.5">{order.cake}</td>
                <td className="whitespace-nowrap p-2.5">
                  <p>{order.pickupDate}</p>
                  <p className="text-xs">{order.pickupTime}</p>
                </td>
                <td className="p-2.5 text-center">
                  <StatusChip status={order.status} />
                </td>
                <td className="whitespace-nowrap p-2.5 text-center font-medium">
                  {order.total ?? "-"}
                </td>
                <td className="px-[3px] py-0.5 text-center">
                  <button
                    type="button"
                    onClick={() => onViewOrder?.(order.id)}
                    aria-label={`Lihat detail pesanan ${order.id}`}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    <img alt="" src={eyeFilled} className="size-[30px]" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
