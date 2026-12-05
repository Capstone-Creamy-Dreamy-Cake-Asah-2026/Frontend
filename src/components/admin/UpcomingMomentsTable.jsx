import ReminderChip from './ReminderChip';

const columns = [
  { label: 'NAMA', width: 'w-[12.5%]' },
  { label: 'KONTAK', width: 'w-[37.5%]' },
  { label: 'RIWAYAT BELI', width: 'w-1/4' },
  { label: 'STATUS', width: 'w-1/4' },
];

export default function UpcomingMomentsTable({ moments }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-primary bg-white">
      <table className="w-full min-w-[560px] table-fixed border-separate border-spacing-4 text-sm leading-[1.45] text-primary">
        <caption className="sr-only">Daftar momen pelanggan yang akan datang</caption>
        <colgroup>
          {columns.map(({ label, width }) => (
            <col key={label} className={width} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {columns.map(({ label }) => (
              <th key={label} scope="col" className="whitespace-nowrap p-2.5 text-center font-bold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {moments.map(({ id, name, email, lastPurchase, tone, statusLabel }) => (
            <tr key={id}>
              <th scope="row" className="whitespace-nowrap p-2.5 text-left font-normal">
                {name}
              </th>
              <td className="whitespace-nowrap p-2.5">{email}</td>
              <td className="whitespace-nowrap p-2.5">{lastPurchase}</td>
              <td className="p-2.5 text-center">
                <ReminderChip tone={tone} label={statusLabel} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
