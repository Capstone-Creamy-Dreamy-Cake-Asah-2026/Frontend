import { STATUS_LABELS } from '../components/admin/statusLabels';

const escapeCell = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`;

export default function exportOrdersCsv(orders, filename = 'rekap-pesanan.csv') {
  const header = ['ID Pesanan', 'Nama', 'Jenis Kue', 'Jadwal Ambil', 'Status', 'Total'];
  const rows = orders.map((order) => [
    order.id,
    order.name,
    order.cake,
    `${order.pickupDate} ${order.pickupTime}`,
    STATUS_LABELS[order.status],
    order.total ?? '',
  ]);

  const csv = [header, ...rows].map((row) => row.map(escapeCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
