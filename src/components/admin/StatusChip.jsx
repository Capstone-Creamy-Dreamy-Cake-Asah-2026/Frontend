import { STATUS_LABELS } from './statusLabels';

const STATUS_CLASS = {
  konfirmasi: 'bg-[rgba(66,98,75,0.5)]',
  bayar: 'bg-[rgba(217,79,92,0.5)]',
  produksi: 'bg-[rgba(126,47,54,0.5)]',
};

export default function StatusChip({ status }) {
  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-primary px-4 pb-[5px] pt-1.5 text-xs font-bold leading-[1.45] text-white ${STATUS_CLASS[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}