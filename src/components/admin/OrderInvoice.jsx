export default function OrderInvoice({ rows, estimate, referenceHref }) {
  return (
    <section className="rounded-2xl border border-primary bg-white p-4 text-sm leading-[1.45] text-primary">
      <h2 className="pb-2 text-base font-bold">RINCIAN PESANAN</h2>

      <dl className="flex flex-col gap-2">
        {rows.map(({ label, value, amount, isReferenceLink }) => (
          <div key={label} className="grid grid-cols-3 gap-x-4">
            <dt className="min-w-0">{label}</dt>
            <dd className="min-w-0 break-words">
              {isReferenceLink ? (
                <a href={referenceHref} target="_blank" rel="noreferrer" className="underline">
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
            {amount !== undefined && <dd className="min-w-0 text-right font-bold">{amount}</dd>}
          </div>
        ))}

        <div className="grid grid-cols-3 items-end gap-x-4 pt-2 text-base font-bold">
          <dt className="col-span-2">ESTIMASI SEMENTARA</dt>
          <dd className="text-right">{estimate}</dd>
        </div>
      </dl>
    </section>
  );
}
