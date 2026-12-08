import { useState } from 'react';
import ikonRefresh from '../../assets/admin/ikon-refresh.svg';
import { PRODUCTION_STATUS_LABELS, STATUS_CLASS } from './statusLabels';

export default function ProductionStatusCard({ status, disabled, onUpdate }) {
  const [draft, setDraft] = useState(status);

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:gap-4 lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">
        Status produksi
      </h2>

      <select
        aria-label="Status produksi"
        value={draft}
        disabled={disabled}
        onChange={(event) => setDraft(event.target.value)}
        className={`w-full appearance-none overflow-hidden rounded-full border border-primary px-3 py-3 text-center text-xs font-bold leading-[normal] text-white [text-align-last:center] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed lg:px-[27px] lg:py-2.5 lg:text-base lg:leading-[1.45] ${STATUS_CLASS[draft]}`}
      >
        {Object.entries(PRODUCTION_STATUS_LABELS).map(([value, label]) => (
          <option key={value} value={value} className="text-primary">
            {label}
          </option>
        ))}
      </select>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onUpdate(draft)}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed lg:h-[46px] lg:border-2 lg:px-5 lg:py-0 lg:text-accent"
      >
        <img alt="" src={ikonRefresh} className="hidden size-5 shrink-0 lg:block" />
        <span className="whitespace-nowrap">Perbarui status</span>
      </button>
    </section>
  );
}