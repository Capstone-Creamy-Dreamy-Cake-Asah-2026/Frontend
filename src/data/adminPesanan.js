export const PAGE_SIZE = 7;
export const MOBILE_PAGE_SIZE = 6;
export const TOTAL_ORDERS = 50;

export const statusSortOptions = [
  { label: 'Semua status', value: 'all' },
  { label: 'Urutkan: Awal → Selesai', value: 'sort_asc' },
  { label: 'Urutkan: Selesai → Awal', value: 'sort_desc' },
  { label: 'Menunggu konfirmasi', value: 'konfirmasi' },
  { label: 'Menunggu bayar', value: 'bayar' },
  { label: 'Diproses', value: 'produksi' },
  { label: 'Siap', value: 'siap' },
  { label: 'Dikirim', value: 'dikirim' },
  { label: 'Sudah diterima', value: 'selesai' },
  { label: 'Dibatalkan', value: 'batal' },
];

export const orderStats = [
  { id: 'semua', title: 'Semua', value: '50', tone: 'accent' },
  { id: 'konfirmasi', title: 'Perlu konfirmasi', value: '3', tone: 'primary' },
  { id: 'bayar', title: 'Menunggu bayar', value: '5', tone: 'accent' },
  { id: 'produksi', title: 'Diproduksi', value: '8', tone: 'accent' },
  { id: 'siap', title: 'Siap diambil', value: '4', tone: 'accent' },
];

// `mobile` = teks kartu pesanan di layar kecil (desain mobile memakai data contoh berbeda).
export const orders = [
  {
    id: 'C-12456', name: 'Amba', cake: 'Midi 15cm', pickupDate: '20 Desember 2026', pickupTime: '13.00 WIB', status: 'konfirmasi', total: null,
    mobile: { id: 'C-12345', summary: 'Amba · Midi 15 cm', schedule: '20 Desember 2026 · 14.00 WIB', total: 'Total: -' },
  },
  {
    id: 'C-12456', name: 'Budi', cake: 'Whole 20cm', pickupDate: '20 Desember 2026', pickupTime: '18.00 WIB', status: 'bayar', total: 'Rp150.000',
    mobile: { id: 'C-12346', summary: 'Budi · Whole 20 cm', schedule: '20 Desember 2026 · 18.00 WIB', total: 'Rp300.000' },
  },
  {
    id: 'C-12456', name: 'Siti', cake: 'Boucake', pickupDate: '20 Desember 2026', pickupTime: '19.00 WIB', status: 'produksi', total: 'Rp250.000',
    mobile: { id: 'C-12347', summary: 'Siti · Boucake 15 cm', schedule: '20 Desember 2026 · 19.00 WIB', total: 'Rp200.000' },
  },
  {
    id: 'C-12456', name: 'Amba', cake: 'Midi 15cm', pickupDate: '20 Desember 2026', pickupTime: '13.00 WIB', status: 'konfirmasi', total: null,
    mobile: { id: 'C-12348', summary: 'Dina · Midi 15 cm', schedule: '21 Desember 2026 · 13.00 WIB', total: 'Total: -' },
  },
  {
    id: 'C-12456', name: 'Budi', cake: 'Whole 20cm', pickupDate: '20 Desember 2026', pickupTime: '18.00 WIB', status: 'bayar', total: 'Rp150.000',
    mobile: { id: 'C-12349', summary: 'Rafi · Whole 20 cm', schedule: '21 Desember 2026 · 15.00 WIB', total: 'Rp300.000' },
  },
  {
    id: 'C-12456', name: 'Siti', cake: 'Boucake', pickupDate: '20 Desember 2026', pickupTime: '19.00 WIB', status: 'produksi', total: 'Rp250.000',
    mobile: { id: 'C-12350', summary: 'Lala · Boucake 15 cm', schedule: '21 Desember 2026 · 17.00 WIB', total: 'Rp200.000' },
  },
];