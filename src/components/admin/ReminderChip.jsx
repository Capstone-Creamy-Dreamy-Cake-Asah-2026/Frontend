const TONE_CLASS = {
  terkirim: 'bg-[rgba(66,98,75,0.5)]',
  terjadwal: 'bg-[rgba(217,79,92,0.5)]',
};

export default function ReminderChip({ tone, label }) {
  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-primary px-3 py-[5px] text-xs font-bold leading-[normal] text-primary lg:px-4 lg:pb-[5px] lg:pt-1.5 lg:leading-[1.45] ${TONE_CLASS[tone]}`}
    >
      {label}
    </span>
  );
}
