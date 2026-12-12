import { STATUS_CLASS, STATUS_LABELS } from './statusLabels';

const SIZE = {
  sm: 'px-3 py-[5px] text-xs leading-[normal] lg:px-4 lg:pb-[5px] lg:pt-1.5 lg:leading-[1.45]',
  lg: 'px-3 py-[5px] text-xs leading-[normal] lg:px-4 lg:pb-[5px] lg:pt-1.5 lg:text-base lg:leading-[1.45]',
};

export default function StatusChip({ status, size = 'sm' }) {
  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-primary font-bold ${SIZE[size]} ${STATUS_CLASS[status] ?? 'bg-surface text-[#4a1b22]'}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}