export const PAGE_SIZE = 6;
export const TOTAL_HISTORY = 120;
export const PAGE_COUNT = 8;

export const reminderStats = [
  { id: 'terjadwal', title: 'Terjadwal', value: '24', caption: '7 hari ke depan' },
  { id: 'terkirim', title: 'Terkirim bulan ini', value: '86', caption: 'Email & notifikasi aplikasi' },
  { id: 'setuju', title: 'Pelanggan setuju', value: '128', caption: 'Persetujuan dapat dicabut' },
];

export const statusOptions = ['Status', 'Terkirim', 'Terjadwal'];

export const upcomingMoments = [
  { id: 'momen-1', name: 'Amba', email: 'ambalabu@gmail.com', lastPurchase: 'Midi 15cm', tone: 'terkirim', statusLabel: 'Terkirim' },
  { id: 'momen-2', name: 'Budi', email: 'ambalabu@gmail.com', lastPurchase: 'Whole 20cm', tone: 'terkirim', statusLabel: 'Terkirim' },
  { id: 'momen-3', name: 'Siti', email: 'ambalabu@gmail.com', lastPurchase: 'Boucake', tone: 'terkirim', statusLabel: 'Terkirim' },
  { id: 'momen-4', name: 'Amba', email: 'ambalabu@gmail.com', lastPurchase: 'Midi 15cm', tone: 'terjadwal', statusLabel: '1 Hari lagi' },
  { id: 'momen-5', name: 'Budi', email: 'ambalabu@gmail.com', lastPurchase: 'Whole 20cm', tone: 'terjadwal', statusLabel: '3 Hari lagi' },
  { id: 'momen-6', name: 'Siti', email: 'ambalabu@gmail.com', lastPurchase: 'Boucake', tone: 'terjadwal', statusLabel: '5 Hari lagi' },
];

export const automationOptions = {
  daysBefore: [1, 3, 7, 14].map((days) => ({ value: String(days), label: `${days} hari sebelumnya` })),
  sendTime: ['08:00 WIB', '09:00 WIB', '10:00 WIB', '12:00 WIB', '15:00 WIB', '18:00 WIB'].map((time) => ({
    value: time,
    label: time,
  })),
  channel: ['Email & aplikasi', 'Email saja', 'Aplikasi saja'].map((channel) => ({ value: channel, label: channel })),
};

export const automationDefaults = {
  daysBefore: '7',
  sendTime: '09:00 WIB',
  channel: 'Email & aplikasi',
};
