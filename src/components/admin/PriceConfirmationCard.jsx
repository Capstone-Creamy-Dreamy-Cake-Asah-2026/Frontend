import { useId } from 'react';
import ikonSend from '../../assets/admin/ikon-send.svg';
import { formatRupiah, parseRupiah } from '../../utils/formatRupiah';

function PriceField({ label, value, onChange, readOnly }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold leading-[1.45] text-primary">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        value={formatRupiah(value)}
        readOnly={readOnly}
        onChange={(event) => onChange(parseRupiah(event.target.value))}
        className="h-[50px] w-full rounded-full border border-surface bg-surface px-[15px] text-sm leading-[1.45] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary read-only:cursor-default"
      />
    </div>
  );
}

export default function PriceConfirmationCard({
  basePrice,
  extraFee,
  onBasePriceChange,
  onExtraFeeChange,
  onConfirm,
  confirmed,
}) {
  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white p-4">
      <h2 className="text-[22px] font-bold leading-[1.45] text-primary">Konfirmasi harga</h2>

      <PriceField label="Harga dasar" value={basePrice} onChange={onBasePriceChange} readOnly={confirmed} />
      <PriceField label="Biaya tambahan" value={extraFee} onChange={onExtraFeeChange} readOnly={confirmed} />

      <div className="flex flex-col gap-[11px] leading-[1.45] text-primary">
        <p className="text-sm font-bold">Total final</p>
        <p className="text-[30px] font-extrabold" aria-live="polite">
          {formatRupiah(basePrice + extraFee)}
        </p>
      </div>

      <button
        type="button"
        onClick={onConfirm}
        disabled={confirmed}
        className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5 text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        <img alt="" src={ikonSend} className="size-5 shrink-0" />
        <span className="whitespace-nowrap">Konfirmasi &amp; kirim harga</span>
      </button>
    </section>
  );
}
