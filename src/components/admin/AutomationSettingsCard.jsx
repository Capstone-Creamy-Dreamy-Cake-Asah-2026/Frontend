import { useId } from 'react';
import ikonSave from '../../assets/admin/ikon-save.svg';
import { automationOptions } from '../../data/adminPengingat';

function PillSelect({ label, value, options, onChange }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-bold leading-[1.45] text-primary">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-[50px] w-full cursor-pointer appearance-none rounded-full border border-surface bg-surface px-[15px] text-sm leading-[1.45] text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function AutomationSettingsCard({ settings, onChange, onSave }) {
  const setField = (name) => (value) => onChange({ ...settings, [name]: value });

  return (
    <section className="flex flex-col gap-4 rounded-2xl border border-primary bg-white p-4">
      <h2 className="text-xl font-bold leading-[1.45] text-primary">Otomatisasi momen</h2>

      <PillSelect
        label="Kirim sebelum momen"
        value={settings.daysBefore}
        options={automationOptions.daysBefore}
        onChange={setField('daysBefore')}
      />
      <PillSelect
        label="Waktu kirim"
        value={settings.sendTime}
        options={automationOptions.sendTime}
        onChange={setField('sendTime')}
      />
      <PillSelect
        label="Saluran"
        value={settings.channel}
        options={automationOptions.channel}
        onChange={setField('channel')}
      />

      <div className="flex flex-col gap-2">
        <p className="text-sm font-bold leading-[1.45] text-primary">Pratinjau pesan</p>
        <p
          aria-live="polite"
          className="min-h-[110px] rounded-xl bg-surface px-4 py-2.5 text-[13px] leading-[1.45] text-primary"
        >
          Hai [Nama], sekarang H-{settings.daysBefore} sebelum momen spesial orang tersayang [Tanggal]. Yuk,
          siapkan kue yang penuh cerita bersama kami.
        </p>
      </div>

      <button
        type="button"
        onClick={onSave}
        className="flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-primary bg-primary px-5 text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <img alt="" src={ikonSave} className="size-5 shrink-0" />
        <span className="whitespace-nowrap">Simpan pengaturan</span>
      </button>
    </section>
  );
}
