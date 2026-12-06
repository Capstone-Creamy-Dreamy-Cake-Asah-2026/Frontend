import { useState } from 'react';
import ikonRefresh from '../../assets/admin/ikon-refresh.svg';
import DropdownSelect from '../DropdownSelect';
import { PRODUCTION_STATUS_LABELS, STATUS_CLASS } from './statusLabels';

const statusOptions = Object.entries(PRODUCTION_STATUS_LABELS).map(([value, label]) => ({ value, label }));

// Beri `key={status}` dari induk agar pilihan ikut reset saat status berubah dari luar.
export default function ProductionStatusCard({ status, disabled, onUpdate }) {
  const [draft, setDraft] = useState(status);

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-primary bg-white p-4">
      <h2 className="text-xl font-bold leading-[1.45] text-primary">Status produksi</h2>

      <DropdownSelect
        label="Status produksi"
        value={draft}
        options={statusOptions}
        disabled={disabled}
        onChange={setDraft}
        wrapperClassName="w-full"
        buttonClassName={`relative flex w-full min-w-0 cursor-pointer items-center justify-center rounded-full border border-primary px-9 py-2.5 text-center text-base font-bold leading-[1.45] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed ${STATUS_CLASS[draft]}`}
        textClassName="text-center"
        renderIcon={(open) => (
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-white transition-transform ${open ? 'rotate-180' : ''}`}
          >
            <path d="M5 7.5L10 12.5L15 7.5" />
          </svg>
        )}
      />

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
