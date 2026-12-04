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

export default function RecentOrdersTable({ title, orders, onViewOrder }) {
  return (
    <section className="min-w-0 flex-1 rounded-xl bg-primary">
      <h2 className="p-4 text-xl font-bold leading-[1.45] text-white">{title}</h2>

      <div className="overflow-x-auto rounded-xl border border-primary bg-white">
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
          <tbody>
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
