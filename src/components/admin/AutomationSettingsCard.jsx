import { useId } from "react";
import downArrow from "../../assets/admin/down-arrow.svg";
import ikonSave from "../../assets/admin/ikon-save.svg";
import { automationOptions } from "../../data/adminPengingat";
import DropdownSelect from "../DropdownSelect";

function PillSelect({ label, value, options, onChange }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5 lg:gap-2">
      <label
        htmlFor={id}
        className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]"
      >
        {label}
      </label>
      <DropdownSelect
        id={id}
        value={value}
        options={options}
        onChange={onChange}
        wrapperClassName="w-full"
        buttonClassName="flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-xl border border-primary bg-white px-4 py-[13px] text-sm leading-[normal] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[50px] lg:rounded-full lg:border-surface lg:bg-surface lg:px-[15px] lg:py-0 lg:leading-[1.45]"
        renderIcon={(open) => (
          <img
            alt=""
            src={downArrow}
            className={`hidden size-4 shrink-0 transition-transform lg:block ${open ? "rotate-180" : ""}`}
          />
        )}
      />
    </div>
  );
}

export default function AutomationSettingsCard({
  settings,
  saving,
  onChange,
  onSave,
}) {
  const setField = (name) => (value) =>
    onChange({ ...settings, [name]: value });
  const daysBefore = settings.sendBeforeDays ?? settings.daysBefore;
  const template = settings.messageTemplate ?? "";
  const preview = template
    .replaceAll("[Nama]", "Rina")
    .replaceAll("[Hari]", daysBefore)
    .replaceAll("[Tanggal]", "20 Des 2026");

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:gap-4 lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">
        Otomatisasi momen
      </h2>

      <PillSelect
        label="Kirim sebelum momen"
        value={daysBefore}
        options={automationOptions.daysBefore}
        onChange={setField("sendBeforeDays")}
      />
      <PillSelect
        label="Waktu kirim"
        value={settings.sendTime}
        options={automationOptions.sendTime}
        onChange={setField("sendTime")}
      />
      <PillSelect
        label="Saluran"
        value={settings.channel}
        options={automationOptions.channel}
        onChange={setField("channel")}
      />

      <div className="flex flex-col gap-1.5 lg:gap-2">
        <label
          htmlFor="message-template"
          className="text-sm font-bold text-primary"
        >
          Template pesan
        </label>
        <textarea
          id="message-template"
          rows={5}
          value={template}
          onChange={(e) => setField("messageTemplate")(e.target.value)}
          className="w-full resize-y rounded-xl border border-primary bg-white px-4 py-3 text-sm text-primary focus-visible:outline-2 focus-visible:outline-primary"
        />
        <p className="text-xs text-primary">
          Variabel: [Nama], [Hari], [Tanggal]
        </p>
        <p className="text-sm font-bold text-primary">Pratinjau pesan</p>
        <p className="whitespace-pre-wrap wrap-break-word rounded-xl bg-surface px-4 py-3 text-[13px] text-primary">
          {preview}
        </p>
      </div>

      <button
        type="button"
        onClick={onSave}
        disabled={saving || !template.trim()}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-primary bg-primary px-6 py-[13px] text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60 lg:h-[46px] lg:border-2 lg:px-5 lg:py-0"
      >
        <img
          alt=""
          src={ikonSave}
          className="hidden size-5 shrink-0 lg:block"
        />
        <span className="whitespace-nowrap">
          {saving ? "Menyimpan..." : "Simpan pengaturan"}
        </span>
      </button>
    </section>
  );
}
