const TONE_CLASS = {
  terkirim: 'bg-[rgba(66,98,75,0.5)]',
  terjadwal: 'bg-[rgba(217,79,92,0.5)]',
};

export default function ReminderChip({ tone, label }) {
  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-primary px-4 pb-[5px] pt-1.5 text-xs font-bold leading-[1.45] text-primary ${TONE_CLASS[tone]}`}
    >
      {label}
    </span>
  );
}
