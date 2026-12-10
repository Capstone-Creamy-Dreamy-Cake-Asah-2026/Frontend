import rightArrow from '../../assets/admin/right-arrow.svg';
import StatusChip from './StatusChip';

const columns = [
  { label: 'ID PESANAN', width: 'w-[16.67%]' },
  { label: 'NAMA', width: 'w-[8.33%]' },
  { label: 'JENIS KUE', width: 'w-[16.67%]' },
  { label: 'JADWAL AMBIL', width: 'w-[25%]' },
  { label: 'STATUS', width: 'w-[25%]', center: true },
  { label: 'AKSI', width: 'w-[8.33%]', center: true },
];

// Desktop: tabel di dalam panel burgundy. Mobile: kartu pesanan di kartu putih.
export default function RecentOrdersTable({ title, orders, onViewOrder }) {
  return (
    <section className="flex min-w-0 flex-1 flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:block lg:rounded-xl lg:border-0 lg:bg-primary lg:p-0">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:p-4 lg:text-xl lg:leading-[1.45] lg:text-white">
        {title}
      </h2>

      <ul className="admin-stagger flex flex-col gap-2.5 lg:hidden">
        {orders.map((order, index) => (
          <li
            key={`${order.id}-${index}`}
            className="flex flex-col gap-1.5 rounded-xl border border-primary bg-white px-3.5 py-3 leading-[normal]"
          >
            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 text-sm font-bold text-primary">{order.mobile.id}</p>
              <StatusChip status={order.status} />
            </div>
            <p className="text-sm font-medium text-primary">{order.mobile.summary}</p>
            <p className="text-xs text-accent">{order.pickup}</p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onViewOrder?.(order.id)}
                aria-label={`Lihat detail pesanan ${order.mobile.id}`}
                className="cursor-pointer text-xs font-bold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Lihat detail&nbsp;&nbsp;›
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-xl border border-primary bg-white lg:block">
        <table className="w-full min-w-[720px] table-fixed border-separate border-spacing-4 text-sm leading-[1.45] text-primary">
          <caption className="sr-only">{title}</caption>
          <colgroup>
            {columns.map(({ label, width }) => (
              <col key={label} className={width} />
            ))}
          </colgroup>
          <thead>
            <tr className="h-10">
              {columns.map(({ label, center }) => (
                <th
                  key={label}
                  scope="col"
                  className={`whitespace-nowrap p-2.5 font-bold ${center ? 'text-center' : 'text-left'}`}
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="admin-stagger">
            {orders.map((order, index) => (
              <tr key={`${order.id}-${index}`} className="h-12">
                <th scope="row" className="whitespace-nowrap p-2.5 text-left font-bold">
                  {order.id}
                </th>
                <td className="whitespace-nowrap p-2.5">{order.name}</td>
                <td className="whitespace-nowrap p-2.5">{order.cake}</td>
                <td className="whitespace-nowrap p-2.5">{order.pickup}</td>
                <td className="p-2.5 text-center">
                  <StatusChip status={order.status} />
                </td>
                <td className="p-2.5 text-center">
                  <button
                    type="button"
                    onClick={() => onViewOrder?.(order.id)}
                    aria-label={`Lihat detail pesanan ${order.id}`}
                    className="inline-flex cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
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