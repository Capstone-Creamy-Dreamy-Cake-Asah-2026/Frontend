const STATUS = {
  konfirmasi: { label: 'Perlu konfirmasi', className: 'bg-[rgba(66,98,75,0.5)]' },
  bayar: { label: 'Menunggu bayar', className: 'bg-[rgba(217,79,92,0.5)]' },
  produksi: { label: 'Diproduksi', className: 'bg-[rgba(126,47,54,0.5)]' },
};

export default function StatusChip({ status }) {
  const { label, className } = STATUS[status];

  return (
    <span
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border border-primary px-4 pb-[5px] pt-1.5 text-xs font-bold leading-[1.45] text-white ${className}`}
    >
      {label}
    </span>
  );
}
