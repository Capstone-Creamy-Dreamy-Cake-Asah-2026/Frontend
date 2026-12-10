import { useId } from "react";
import ikonSend from "../../assets/admin/ikon-send.svg";
import { formatRupiah, parseRupiah } from "../../utils/formatRupiah";

function PriceField({ label, mobileLabel = label, value, onChange, readOnly }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5 lg:gap-2">
      <label
        htmlFor={id}
        className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]"
      >
        <span className="lg:hidden">{mobileLabel}</span>
        <span className="hidden lg:inline">{label}</span>
      </label>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        value={formatRupiah(value)}
        readOnly={readOnly}
        onChange={(event) => onChange(parseRupiah(event.target.value))}
        className="w-full rounded-xl border border-primary bg-white px-4 py-[13px] text-sm leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary read-only:cursor-default lg:h-[50px] lg:rounded-full lg:border-surface lg:bg-surface lg:px-[15px] lg:py-0 lg:leading-[1.45]"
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
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-[22px] lg:leading-[1.45]">
        Konfirmasi harga
      </h2>

      <PriceField
        label="Harga dasar"
        value={basePrice}
        onChange={onBasePriceChange}
        readOnly={confirmed}
      />
      <PriceField
        label="Biaya tambahan"
        mobileLabel="Biaya tambahan"
        value={extraFee}
        onChange={onExtraFeeChange}
        readOnly={confirmed}
      />

      <div className="flex flex-col gap-2.5 leading-[normal] text-primary lg:gap-[11px] lg:leading-[1.45]">
        <p className="text-sm font-bold">Total final</p>
        <p
          className="text-[32px] font-bold lg:text-[30px] lg:font-extrabold"
          aria-live="polite"
        >
          {formatRupiah(basePrice + extraFee)}
        </p>
      </div>

      <button
        type="button"
        onClick={onConfirm}
        disabled={confirmed}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-primary bg-primary px-6 py-[13px] text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 lg:h-[46px] lg:border-2 lg:px-5 lg:py-0"
      >
        <img
          alt=""
          src={ikonSend}
          className="hidden size-5 shrink-0 lg:block"
        />
        <span className="whitespace-nowrap">Konfirmasi &amp; kirim harga</span>
      </button>
    </section>
  );
}
