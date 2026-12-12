import { useState } from "react";
import { RefreshCw } from "lucide-react";
import DropdownSelect from "../DropdownSelect";
import { PRODUCTION_STATUS_LABELS, STATUS_CLASS } from "./statusLabels";

export default function ProductionStatusCard({
  status,
  disabled,
  onUpdate,
  onDraftChange,
}) {
  const [draft, setDraft] = useState(status);
  const allStatusOptions = Object.entries(PRODUCTION_STATUS_LABELS).map(
    ([value, label]) => ({ value, label }),
  );
  const statusOptions = allStatusOptions;

  const handleDraftChange = (nextStatus) => {
    setDraft(nextStatus);
    onDraftChange?.(nextStatus);
  };

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:gap-4 lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">
        Status produksi
      </h2>

      <DropdownSelect
        label="Status produksi"
        value={draft}
        options={statusOptions}
        onChange={handleDraftChange}
        disabled={disabled}
        wrapperClassName="w-full"
        buttonClassName={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-full border border-primary px-4 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70 lg:px-5 lg:py-2.5 lg:text-base ${STATUS_CLASS[draft] ?? "bg-surface text-[#4a1b22]"}`}
        renderIcon={(open) => (
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`size-4 shrink-0 text-current transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          >
            <path d="M5 7.5L10 12.5L15 7.5" />
          </svg>
        )}
      />

      <button
        type="button"
        disabled={disabled}
        onClick={() => onUpdate(draft)}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-primary bg-white px-6 py-[13px] text-sm font-bold leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed lg:h-[46px] lg:border-2 lg:px-5 lg:py-0 lg:text-accent"
      >
        <RefreshCw className="hidden size-5 shrink-0 lg:block" />
        <span className="whitespace-nowrap">Perbarui status</span>
      </button>
    </section>
  );
}
