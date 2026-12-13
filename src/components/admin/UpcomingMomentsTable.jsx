import ReminderChip from "./ReminderChip";

const columns = [
  { label: "NAMA", width: "w-[18%]" },
  { label: "KONTAK", width: "w-[30%]" },
  { label: "RIWAYAT BELI", width: "" }, // mengambil sisa ruang
  { label: "STATUS", width: "w-40" }, // lebar tetap untuk chip
];

// Mobile & tablet: daftar kartu kontak. Desktop (xl ke atas): tabel.
export default function UpcomingMomentsTable({ moments }) {
  return (
    <>
      <ul className="admin-stagger flex flex-col gap-2.5 xl:hidden">
        {moments.length === 0 ? (
          <li className="rounded-xl bg-white p-4 text-center text-xs font-medium text-primary">
            Belum ada pengingat momen dalam rentang waktu ini.
          </li>
        ) : (
          moments.map(({ id, tone, mobile }) => (
            <li
              key={id}
              className="flex items-center gap-2 rounded-xl bg-white p-3"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-0.5 wrap-break-word leading-[normal]">
                <p className="text-sm font-bold text-primary">{mobile.name}</p>
                <p className="text-xs text-primary">{mobile.email}</p>
                <p className="text-xs text-accent">
                  Riwayat: {mobile.lastPurchase}
                </p>
              </div>
              <ReminderChip tone={tone} label={mobile.statusLabel} />
            </li>
          ))
        )}
      </ul>

      <div className="hidden overflow-x-auto rounded-2xl border border-primary bg-white xl:block">
        <table className="w-full min-w-[640px] table-fixed border-separate border-spacing-x-2 border-spacing-y-4 text-sm leading-[1.45] text-primary">
          <caption className="sr-only">
            Daftar momen pelanggan yang akan datang
          </caption>
          <colgroup>
            {columns.map(({ label, width }) => (
              <col key={label} className={width} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {columns.map(({ label }) => (
                <th
                  key={label}
                  scope="col"
                  className="p-2.5 text-center font-bold"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="admin-stagger">
            {moments.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center text-sm font-medium text-primary"
                >
                  Belum ada pengingat momen dalam rentang waktu ini.
                </td>
              </tr>
            ) : (
              moments.map(
                ({ id, name, email, lastPurchase, tone, statusLabel }) => (
                  <tr key={id}>
                    <th
                      scope="row"
                      className="wrap-break-word p-2.5 text-left font-normal"
                    >
                      {name}
                    </th>
                    <td className="break-all p-2.5">{email}</td>
                    <td className="wrap-break-word p-2.5">{lastPurchase}</td>
                    <td className="whitespace-nowrap p-2.5 text-center">
                      <ReminderChip tone={tone} label={statusLabel} />
                    </td>
                  </tr>
                ),
              )
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
