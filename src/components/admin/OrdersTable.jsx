import eyeFilled from '../../assets/admin/eye-filled.svg';
import StatusChip from './StatusChip';

const columns = [
  { label: 'ID PESANAN', width: 'w-[14.3%]' },
  { label: 'NAMA', width: 'w-[8.7%]' },
  { label: 'JENIS KUE', width: 'w-[14.5%]' },
  { label: 'JADWAL AMBIL', width: 'w-[20.5%]' },
  { label: 'STATUS', width: 'w-[20.9%]', center: true },
  { label: 'TOTAL', width: 'w-[13.9%]', center: true },
  { label: 'AKSI', width: 'w-[7.2%]', center: true },
];

export default function OrdersTable({ orders, onViewOrder }) {
  return (
    <>
      <ul className="flex flex-col gap-2.5 lg:hidden">
        {orders.map((order, index) => (
          <li
            key={`${order.id}-${index}`}
            className="flex flex-col gap-1.5 rounded-xl border border-primary bg-white px-3.5 py-3 leading-[normal]"
          >
            <div className="flex items-center gap-2">
              <p className="min-w-0 flex-1 text-sm font-bold text-primary">{order.id}</p>
              <StatusChip status={order.status} />
            </div>
            <p className="text-sm font-medium text-primary">
              {order.name} · {order.cake}
            </p>
            <p className="text-xs text-accent">
              {order.pickupDate} · {order.pickupTime}
            </p>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <p className="text-xs font-bold text-primary">
                {order.total ?? 'Menunggu konfirmasi harga'}
              </p>
              <button
                type="button"
                onClick={() => onViewOrder?.(order.id)}
                aria-label={`Lihat detail pesanan ${order.id}`}
                className="cursor-pointer text-xs font-bold text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Lihat detail&nbsp;&nbsp;›
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="hidden overflow-x-auto rounded-2xl border border-primary bg-white lg:block">
        <table className="w-full min-w-[860px] table-fixed border-separate border-spacing-4 text-sm leading-[1.45] text-primary">
          <caption className="sr-only">Daftar semua pesanan</caption>
          <colgroup>
            {columns.map(({ label, width }) => (
              <col key={label} className={width} />
            ))}
          </colgroup>
          <thead>
            <tr>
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
              <tr key={`${order.id}-${index}`}>
                <th scope="row" className="whitespace-nowrap p-2.5 text-left font-bold">
                  {order.id}
                </th>
                <td className="whitespace-nowrap p-2.5">{order.name}</td>
                <td className="whitespace-nowrap p-2.5">{order.cake}</td>
                <td className="whitespace-nowrap p-2.5">
                  <p>{order.pickupDate}</p>
                  <p className="text-xs">{order.pickupTime}</p>
                </td>
                <td className="p-2.5 text-center">
                  <StatusChip status={order.status} />
                </td>
                <td className="whitespace-nowrap p-2.5 text-center">{order.total ?? '-'}</td>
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
