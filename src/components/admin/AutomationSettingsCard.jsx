import { useId } from 'react';
import downArrow from '../../assets/admin/down-arrow.svg';
import ikonSave from '../../assets/admin/ikon-save.svg';
import { automationOptions } from '../../data/adminPengingat';
import DropdownSelect from '../DropdownSelect';

function PillSelect({ label, value, options, onChange }) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5 lg:gap-2">
      <label htmlFor={id} className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]">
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
            className={`hidden size-4 shrink-0 transition-transform lg:block ${open ? 'rotate-180' : ''}`}
          />
        )}
      />
    </div>
  );
}

export default function AutomationSettingsCard({ settings, onChange, onSave }) {
  const setField = (name) => (value) => onChange({ ...settings, [name]: value });

  return (
    <section className="flex flex-col gap-2.5 rounded-2xl border border-primary bg-white px-[15px] py-4 lg:gap-4 lg:p-4">
      <h2 className="text-lg font-bold leading-[normal] text-primary lg:text-xl lg:leading-[1.45]">Otomatisasi momen</h2>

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

      <div className="flex flex-col gap-1.5 lg:gap-2">
        <p className="text-sm font-bold leading-[normal] text-primary lg:leading-[1.45]">Pratinjau pesan</p>
        <p
          aria-live="polite"
          className="rounded-xl border border-primary bg-white px-4 py-[13px] text-sm leading-[normal] text-primary lg:min-h-[110px] lg:border-0 lg:bg-surface lg:py-2.5 lg:text-[13px] lg:leading-[1.45]"
        >
          Hai [Nama], sekarang H-{settings.daysBefore} sebelum momen spesial orang tersayang [Tanggal]. Yuk,
          siapkan kue yang penuh cerita bersama kami.
        </p>
      </div>

      <button
        type="button"
        onClick={onSave}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-primary bg-primary px-6 py-[13px] text-sm font-bold leading-[normal] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:h-[46px] lg:border-2 lg:px-5 lg:py-0"
      >
        <img alt="" src={ikonSave} className="hidden size-5 shrink-0 lg:block" />
        <span className="whitespace-nowrap">Simpan pengaturan</span>
      </button>
    </section>
  );
}
