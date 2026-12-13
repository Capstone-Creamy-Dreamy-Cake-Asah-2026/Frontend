export const PAGE_SIZE = 6;
export const TOTAL_HISTORY = 120;
export const PAGE_COUNT = 8;
export const MOBILE_PAGE_COUNT = 20;

export const reminderStats = [
  {
    id: "terjadwal",
    title: "Terjadwal",
    value: "24",
    caption: "7 hari ke depan",
  },
  {
    id: "terkirim",
    title: "Terkirim bulan ini",
    value: "86",
    caption: "Email & notifikasi aplikasi",
  },
  {
    id: "setuju",
    title: "Pelanggan setuju",
    value: "128",
    caption: "Persetujuan dapat dicabut",
  },
];

export const statusOptions = ["Status", "Terkirim", "Terjadwal"];
export const upcomingRangeOptions = ["7 hari ke depan", "30 hari ke depan"];

// `mobile` = teks kartu di layar kecil (desain mobile memakai data contoh berbeda).
export const upcomingMoments = [
  {
    id: "momen-1",
    name: "Amba",
    email: "ambalabu@gmail.com",
    lastPurchase: "Midi 15cm",
    tone: "terkirim",
    statusLabel: "Terkirim",
    mobile: {
      name: "Amba",
      email: "amba@example.com",
      lastPurchase: "Midi 15 cm",
      statusLabel: "Terkirim",
    },
  },
  {
    id: "momen-2",
    name: "Budi",
    email: "ambalabu@gmail.com",
    lastPurchase: "Whole 20cm",
    tone: "terkirim",
    statusLabel: "Terkirim",
    mobile: {
      name: "Budi",
      email: "budi@example.com",
      lastPurchase: "Whole 20 cm",
      statusLabel: "Terkirim",
    },
  },
  {
    id: "momen-3",
    name: "Siti",
    email: "ambalabu@gmail.com",
    lastPurchase: "Boucake",
    tone: "terkirim",
    statusLabel: "Terkirim",
    mobile: {
      name: "Siti",
      email: "siti@example.com",
      lastPurchase: "Boucake 15 cm",
      statusLabel: "Terkirim",
    },
  },
  {
    id: "momen-4",
    name: "Amba",
    email: "ambalabu@gmail.com",
    lastPurchase: "Midi 15cm",
    tone: "terjadwal",
    statusLabel: "1 Hari lagi",
    mobile: {
      name: "Dina",
      email: "dina@example.com",
      lastPurchase: "Midi 15 cm",
      statusLabel: "1 hari lagi",
    },
  },
  {
    id: "momen-5",
    name: "Budi",
    email: "ambalabu@gmail.com",
    lastPurchase: "Whole 20cm",
    tone: "terjadwal",
    statusLabel: "3 Hari lagi",
    mobile: {
      name: "Rafi",
      email: "rafi@example.com",
      lastPurchase: "Whole 20 cm",
      statusLabel: "3 hari lagi",
    },
  },
  {
    id: "momen-6",
    name: "Siti",
    email: "ambalabu@gmail.com",
    lastPurchase: "Boucake",
    tone: "terjadwal",
    statusLabel: "5 Hari lagi",
    mobile: {
      name: "Lala",
      email: "lala@example.com",
      lastPurchase: "Boucake 15 cm",
      statusLabel: "5 hari lagi",
    },
  },
];

export const automationOptions = {
  daysBefore: [1, 3, 7, 14].map((days) => ({
    value: String(days),
    label: `${days} hari sebelumnya`,
  })),
  sendTime: [
    "08:00 WIB",
    "09:00 WIB",
    "10:00 WIB",
    "12:00 WIB",
    "15:00 WIB",
    "18:00 WIB",
  ].map((time) => ({
    value: time,
    label: time,
  })),
  channel: ["Email & aplikasi", "Email saja", "Aplikasi saja"].map(
    (channel) => ({ value: channel, label: channel }),
  ),
};

export const automationDefaults = {
  daysBefore: "7",
  sendTime: "09:00 WIB",
  channel: "Email & aplikasi",
  messageTemplate:
    "Hai [Nama], sekarang H-[Hari] sebelum momen spesial orang tersayang [Tanggal]. Yuk, siapkan kue yang penuh cerita bersama kami.",
};
