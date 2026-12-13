const TONE_CLASS = {
  terkirim: 'bg-[#357d4d] text-white',
  sent: 'bg-[#357d4d] text-white',
  terjadwal: 'bg-[#efd06a] text-[#4a1b22]',
  scheduled: 'bg-[#efd06a] text-[#4a1b22]',
};

export default function ReminderChip({ tone, label }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-primary px-3 py-[5px] text-xs font-bold leading-[normal] lg:px-4 lg:pb-[5px] lg:pt-1.5 lg:leading-[1.45] ${TONE_CLASS[tone] ?? 'bg-surface text-[#4a1b22]'}`}
    >
      {label}
    </span>
  );
}
