export const navItems = [
  { key: "dashboard", label: "Dashboard" },
  { key: "pesanan", label: "Pesanan" },
  { key: "galeri", label: "Galeri karya" },
  { key: "pengingat", label: "Pengingat pelanggan" },
];

export const statCards = [
  {
    id: "pesanan-hari-ini",
    title: "Pesanan Hari ini",
    value: "12",
    caption: "3 menunggu konfirmasi",
  },
  {
    id: "perlu-disiapkan",
    title: "Perlu disiapkan",
    value: "8",
    caption: "Pengambilan hari ini",
  },
  {
    id: "pembayaran-masuk",
    title: "Pembayaran masuk",
    value: "Rp2.800.000",
    caption: "Dari 10 pesanan lunas",
  },
  {
    id: "pelanggan-kembali",
    title: "Pelanggan kembali",
    value: "32%",
    caption: "Dari 50 pelanggan bulan ini",
  },
];

export const rangeOptions = ["7 hari terakhir", "30 hari terakhir"];
export const cakeTypeOptions = [
  { label: "Semua jenis", value: "all" },
  { label: "Bento Cake", value: "bento" },
  { label: "Boucake", value: "boucake" },
  { label: "Cupcake", value: "cupcake" },
  { label: "Midi & Large", value: "midi_large" },
  { label: "Whole Cake", value: "whole" },
  { label: "2-Tier / Tingkat", value: "tier" },
  { label: "Custom Cake", value: "custom" },
  { label: "Jar & Cheese Cake", value: "dessert_cake" },
  { label: "Snack / Isi Pcs", value: "pcs" },
];

export const orderTrend = {
  title: "Tren pesanan",
  range: "14–20 Desember 2026",
  days: [
    { day: "Sen", value: 8 },
    { day: "Sel", value: 12 },
    { day: "Rab", value: 10 },
    { day: "Kam", value: 15 },
    { day: "Jum", value: 18 },
    { day: "Sab", value: 14 },
    { day: "Min", value: 12, selected: true },
  ],
};

export const favoriteCakes = [
  {
    name: "Midi & Large",
    orders: 24,
    percent: 48,
    chipClass: "bg-primary text-white",
  },
  {
    name: "Bento Cake",
    orders: 15,
    percent: 30,
    chipClass: "bg-accent text-white",
  },
  {
    name: "Boucake",
    orders: 11,
    percent: 22,
    chipClass: "bg-surface text-primary",
  },
];

export const recentOrders = [
  {
    id: "C-12456",
    name: "Amba",
    cake: "Midi 15cm",
    pickup: "20 Desember 2026",
    status: "konfirmasi",
    mobile: { id: "C-12345", summary: "Amba · Midi 15 cm" },
  },
  {
    id: "C-12456",
    name: "Amba",
    cake: "Midi 15cm",
    pickup: "20 Desember 2026",
    status: "bayar",
    mobile: { id: "C-12346", summary: "Budi · Whole 20 cm" },
  },
  {
    id: "C-12456",
    name: "Amba",
    cake: "Midi 15cm",
    pickup: "20 Desember 2026",
    status: "produksi",
    mobile: { id: "C-12347", summary: "Siti · Boucake 15 cm" },
  },
];

export const reminders = [
  {
    id: "harga",
    title: "3 harga belum dikonfirmasi",
    description: "Tinjau desain sebelum mengirim tagihan ke pelanggan.",
    titleClass: "lg:text-base",
    descriptionClass: "lg:text-sm",
  },
  {
    id: "momen",
    title: "4 pengingat momen spesial",
    description: "Dijadwalkan terkirim besok melalui email dan aplikasi.",
    titleClass: "lg:text-[15px]",
    descriptionClass: "lg:text-[13px]",
  },
];
