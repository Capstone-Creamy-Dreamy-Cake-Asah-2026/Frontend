import { useState } from 'react';
import ikonRefresh from '../../assets/admin/ikon-refresh.svg';
import { PRODUCTION_STATUS_LABELS, STATUS_CLASS } from './statusLabels';

// Beri `key={status}` dari induk agar pilihan ikut reset saat status berubah dari luar.
export default function ProductionStatusCard({ status, disabled, onUpdate }) {
  const [draft, setDraft] = useState(status);

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-primary bg-white p-4">
      <h2 className="text-xl font-bold leading-[1.45] text-primary">Status produksi</h2>

      <select
        aria-label="Status produksi"
        value={draft}
        disabled={disabled}
        onChange={(event) => setDraft(event.target.value)}
        className={`w-full appearance-none overflow-hidden rounded-full border border-primary px-[27px] py-2.5 text-center text-base font-bold leading-[1.45] text-white [text-align-last:center] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed ${STATUS_CLASS[draft]}`}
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
        className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-primary bg-white px-5 text-sm font-bold leading-[normal] text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed"
      >
        <img alt="" src={ikonRefresh} className="size-5 shrink-0" />
        <span className="whitespace-nowrap">Perbarui status</span>
      </button>
    </section>
  );
}
