import { STATUS_CLASS, STATUS_LABELS } from './statusLabels';

// `lg` = chip besar di header Detail pesanan (teks burgundy 16px).
const SIZE = {
  sm: 'text-xs text-white',
  lg: 'text-base text-primary',
};

export default function StatusChip({ status, size = 'sm' }) {
  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-primary px-4 pb-[5px] pt-1.5 font-bold leading-[1.45] ${SIZE[size]} ${STATUS_CLASS[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}