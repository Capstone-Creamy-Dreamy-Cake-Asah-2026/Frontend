import { useIsDesktop } from '../../hooks/useMediaQuery';

export default function OrderInvoice({
  customerRows,
  cakeGroups,
  deliveryRows,
  estimate,
  mobileEstimate = estimate,
}) {
  const isDesktop = useIsDesktop();

  const renderRow = (row, index) => {
    const { label, value, amount } = isDesktop ? row : { ...row, ...row.mobile };

    return (
      <div
        key={row.key ?? `${row.label}-${index}`}
        className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-0.5 lg:grid-cols-3 lg:gap-x-4 lg:gap-y-0"
      >
        <dt className="col-start-1 row-start-1 min-w-0 text-xs lg:text-sm">{label}</dt>
        <dd className="col-span-2 row-start-2 min-w-0 break-words font-medium lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:font-normal">
          {value}
        </dd>
        {amount !== undefined && (
          <dd className="col-start-2 row-start-1 min-w-0 whitespace-nowrap text-right font-bold lg:col-start-3">
            {amount}
          </dd>
        )}
      </div>
    );
  };

  return (
    <section className="flex flex-col gap-3 rounded-2xl border border-primary bg-white px-[15px] py-4 text-sm leading-[normal] text-primary lg:p-4 lg:leading-[1.45]">
      <h2 className="text-sm font-bold lg:text-base">RINCIAN PESANAN</h2>

      <dl className="flex flex-col gap-2.5 border-b border-accent pb-3 lg:gap-2">
        {customerRows.map(renderRow)}
      </dl>

      <div className="flex flex-col gap-3">
        {cakeGroups.map((group) => (
          <section
            key={group.id}
            className="flex flex-col gap-2 rounded-xl border border-accent bg-[#fffafa] p-3 lg:p-4"
          >
            <h3 className="font-bold text-primary">{group.title}</h3>
            <dl className="flex flex-col gap-2 lg:gap-2.5">
              {group.rows.map(renderRow)}
            </dl>
          </section>
        ))}
      </div>

      <dl className="flex flex-col gap-2.5 border-t border-accent pt-3 lg:gap-2">
        {deliveryRows.map(renderRow)}
      </dl>

      <dl>
        <div className="flex items-start justify-between gap-x-3 font-bold lg:grid lg:grid-cols-3 lg:items-end lg:gap-x-4 lg:pt-2 lg:text-base">
          <dt className="lg:col-span-2">ESTIMASI SEMENTARA</dt>
          <dd className="whitespace-nowrap lg:text-right">{isDesktop ? estimate : mobileEstimate}</dd>
        </div>
      </dl>
    </section>
  );
}