import { rupiah } from "../data/format.js";

export const EXTRA = 25000;

const STATUS_ALIASES = {
  dikirim: "shipped",
  canceled: "cancelled",
  failure: "failed",
};

export const statusDetails = {
  waiting: {
    step: 3,
    confirmPageTitle: "Permintaan kuemu sudah terkirim!",
    pageTitle: "Admin sedang memeriksa pesananmu!",
    title: "Menunggu konfirmasi admin",
    note: "Admin sedang meninjau desain, harga, dan jadwal pengambilanmu. Notifikasi akan dikirim melalui WhatsApp atau email.",
  },
  confirmed: {
    step: 4,
    confirmPageTitle: "Selangkah lagi menuju kue impianmu",
    pageTitle: "Harga final telah dikonfirmasi admin",
    title: "Harga final telah dikonfirmasi admin",
    note: "Harga final sudah dikonfirmasi. Silakan selesaikan pembayaran agar pesananmu segera disiapkan.",
  },
  paid: {
    step: 5,
    confirmPageTitle: "Kue manismu sedang disiapkan",
    pageTitle: "Kue manismu sedang disiapkan",
    title: "Pesananmu sedang disiapkan",
    note: "Pembayaran sudah diterima. Pesananmu sedang dibuat oleh tim dapur.",
  },
  ready: {
    step: 6,
    confirmPageTitle: "Kue manismu siap diterima!",
    pageTitle: "Kue manismu siap diterima",
    title: "Kue siap diterima",
    note: "Pesanan selesai dibuat dan dikemas rapi.",
  },
  shipped: {
    step: 6,
    confirmPageTitle: "Kue manismu sedang dikirim!",
    pageTitle: "Kue manismu sedang dikirim",
    title: "Pesanan sedang dikirim",
    note: "Kurir kami sedang mengantar pesananmu ke alamat tujuan.",
  },
  completed: {
    step: 6,
    confirmPageTitle: "Terima kasih sudah memesan!",
    pageTitle: "Terima kasih sudah memesan!",
    title: "Pesanan telah diterima",
    note: "Semoga kuenya bikin momen spesialmu makin berkesan. Jangan lupa simpan di suhu ruang sejuk atau kulkas sebelum disajikan, ya!",
  },
  failed: {
    step: 0,
    confirmPageTitle: "Pesananmu gagal diproses",
    pageTitle: "Pesananmu gagal diproses",
    title: "Pesanan gagal diproses",
    note: "Pesananmu tidak dapat diproses. Silakan hubungi admin untuk bantuan atau buat pesanan baru.",
  },
  cancelled: {
    step: 0,
    confirmPageTitle: "Pesananmu dibatalkan",
    pageTitle: "Pesananmu dibatalkan",
    title: "Pesanan dibatalkan",
    note: "Pesananmu dibatalkan.",
  },
};

export const normalizeOrderId = (value) =>
  value.replace(/^#/, "").trim().toUpperCase();

export const normalizeStatus = (status) => STATUS_ALIASES[status] ?? status;

export const formatOrderDate = (date) =>
  date
    ? new Date(`${date}T00:00`).toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "-";

export const formatOrderTime = (time) =>
  time ? `${time.replace(":", ".")} WIB` : "-";

export function getCurrentOrderRecord(
  order,
  estimate,
  size,
  spongeExtra,
  flavourExtra,
) {
  const status = normalizeStatus(order.status);
  if (!statusDetails[status] || !order.id) return null;

  const paymentIsComplete = ["paid", "ready", "shipped", "completed"].includes(
    status,
  );

  return {
    id: normalizeOrderId(order.id),
    status,
    cake: size.label,
    basePrice: size.price,
    sponge: order.sponge,
    spongeExtra,
    flavour: order.flavour,
    flavourExtra,
    theme: order.theme,
    color: order.color,
    text: order.text,
    reference: order.files.join(", ") || order.reference || "-",
    date: order.date,
    time: order.time,
    method: order.method,
    address: order.address || "-",
    note: order.note || "-",
    customerName: order.name || "",
    customerPhone: order.whatsapp || "",
    customerEmail: order.email || "",
    extra: status === "waiting" ? 0 : EXTRA,
    total: status === "waiting" ? estimate : estimate + EXTRA,
    paymentStatus: paymentIsComplete
      ? "Lunas"
      : status === "waiting"
        ? "Belum tersedia"
        : "Belum dibayar",
    paymentMethod: order.payment === "qris" ? "QRIS" : "Virtual Account",
    paymentCode: order.payment === "qris" ? "qris" : "va",
  };
}

export function extractPerCakeThemesAndNote(rawNote) {
  const text = String(rawNote || "").trim();
  if (!text || text === "-") {
    return { themesByCake: {}, notesByCake: {}, generalNote: "" };
  }

  const themesByCake = {};
  const notesByCake = {};
  const remainingParts = [];

  text.split(/\s*\|\s*(?=Kue\s*#\d+\s*\()/i).forEach((segment) => {
    const part = segment.trim();
    if (!part) return;

    const themeMatch = part.match(
      /^Kue\s*#(\d+)\s*\([^)]*\):\s*tema\s+([\s\S]+)$/i,
    );
    if (themeMatch) {
      themesByCake[Number(themeMatch[1])] = themeMatch[2].trim();
      return;
    }

    const noteMatch = part.match(
      /^Kue\s*#(\d+)\s*\([^)]*\):\s*catatan\s+([\s\S]+)$/i,
    );
    if (noteMatch) {
      notesByCake[Number(noteMatch[1])] = noteMatch[2].trim();
      return;
    }

    remainingParts.push(part);
  });

  return {
    themesByCake,
    notesByCake,
    generalNote: remainingParts.join(" | ").trim(),
  };
}

export function getSummaryRows(record) {
  const { themesByCake, notesByCake, generalNote } =
    extractPerCakeThemesAndNote(record.note);

  const formatReferenceSummary = (value) => {
    if (!value || value === "-") return null;
    const parts = String(value)
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    if (parts.length === 0) return null;
    const urlParts = parts.filter((item) => /^https?:\/\//i.test(item));
    if (urlParts.length > 0) {
      return {
        value:
          urlParts.length > 1
            ? `${urlParts.length} gambar referensi`
            : "Lihat referensi desain",
        href: urlParts[0],
        externalLinkLabel:
          urlParts.length > 1
            ? `${urlParts.length} gambar referensi`
            : "Lihat referensi desain",
      };
    }
    return {
      value: parts.join(", "),
    };
  };

  const normalizedItems =
    Array.isArray(record.items) && record.items.length > 0
      ? record.items
      : [
          {
            cake: record.cake,
            basePrice: record.basePrice,
            quantity: 1,
            sponge: record.sponge,
            spongeExtra: record.spongeExtra,
            flavour: record.flavour,
            flavourExtra: record.flavourExtra,
            theme: record.theme,
            color: record.color,
            text: record.text,
            note: record.note,
            referenceImageUrl: record.reference,
          },
        ];

  const cakeNodes = normalizedItems.map((it, idx) => {
    const qty = Math.max(1, Number(it.quantity) || 1);
    const basePrice = Number(it.basePrice || 0);
    const spongeTotal = Number(it.spongeExtra || 0) * qty;
    const flavourTotal = Number(it.flavourExtra || 0) * qty;
    const itemTheme =
      (it.theme && String(it.theme).trim()) ||
      themesByCake[idx + 1] ||
      (normalizedItems.length === 1 ? record.theme : "");
    const itemColor =
      it.color && it.color !== "-"
        ? it.color
        : normalizedItems.length === 1
          ? record.color
          : "";
    const themeColor = [itemTheme, itemColor]
      .filter((v) => v && String(v).trim() && String(v).trim() !== "-")
      .join("/");
    const refInfo = formatReferenceSummary(
      it.referenceImageUrl ||
        (normalizedItems.length === 1 ? record.reference : ""),
    );
    const itemNote =
      (it.note && String(it.note).trim() && String(it.note).trim() !== "-"
        ? String(it.note).trim()
        : "") ||
      notesByCake[idx + 1] ||
      (idx === 0 ? generalNote : "");

    const children = [
      {
        key: `cake-${idx}-sponge`,
        label: "Kue Dasar",
        value: it.sponge || "-",
        amount: spongeTotal ? rupiah(spongeTotal) : "0",
      },
      {
        key: `cake-${idx}-flavour`,
        label: "Rasa Kue",
        value: it.flavour || "-",
        amount: flavourTotal ? rupiah(flavourTotal) : "0",
      },
      {
        key: `cake-${idx}-theme`,
        label: "Tema/Warna",
        value: themeColor || "-",
        amount: "0",
      },
      {
        key: `cake-${idx}-text`,
        label: "Tulisan di Kue",
        value: it.text && it.text !== "-" ? it.text : "-",
      },
    ];

    if (refInfo) {
      children.push({
        key: `cake-${idx}-reference`,
        label: "Referensi Desain",
        ...refInfo,
      });
    }

    children.push({
      key: `cake-${idx}-note`,
      label: "Catatan Tambahan",
      value: itemNote || "-",
    });

    return {
      key: `cake-${idx + 1}`,
      label: `Kue #${idx + 1}`,
      value: qty > 1 ? `${it.cake} (×${qty})` : it.cake || "-",
      amount: rupiah(basePrice * qty),
      children,
    };
  });

  const rows = [
    {
      key: "customer-name",
      label: "Nama Pemesan",
      value: record.customerName?.trim() || "-",
    },
    {
      key: "customer-contact",
      label: "Kontak Pemesan",
      children: [
        {
          key: "customer-phone",
          label: "Nomor HP",
          value: record.customerPhone?.trim() || "-",
        },
        {
          key: "customer-email",
          label: "Alamat Email",
          value: record.customerEmail?.trim() || "-",
        },
      ],
    },
    {
      key: "ordered-products",
      label: "Produk yang Dipesan",
      children: cakeNodes,
    },
    {
      key: "pickup-date",
      label: "Tanggal Penerimaan",
      value: record.formattedDate || formatOrderDate(record.date),
    },
    {
      key: "pickup-time",
      label: "Jam Penerimaan",
      value: formatOrderTime(record.time),
    },
    {
      key: "delivery-method",
      label: "Jenis Penerimaan",
      value: record.method || "-",
    },
    {
      key: "delivery-address",
      label: "Alamat",
      value: record.address?.trim() || "-",
    },
  ];

  return rows;
}

export function getOrderSteps(record, current) {
  const pickupDate = formatOrderDate(record.date);
  const pickupTime = record.time ? record.time.replace(":", ".") : "";
  const schedule = [
    pickupDate !== "-" ? pickupDate : "",
    pickupTime ? `${pickupTime} WIB` : "",
  ]
    .filter(Boolean)
    .join(" · ");

  const step6Meta =
    record.status === "failed"
      ? "Pesanan gagal diproses"
      : record.status === "cancelled"
        ? "Pesanan dibatalkan"
        : record.status === "completed"
      ? "Pesanan sudah diterima"
      : record.status === "shipped"
        ? "Sedang dikirim oleh kurir"
        : current === 6
          ? record.method === "Kurir"
            ? "Siap dikirim ke alamatmu"
            : "Pesanan siap diambil"
          : schedule
            ? `Jadwal: ${schedule}`
            : "Menunggu jadwal selesai";

  return [
    {
      label: "Pilih jenis cake dan ukuran",
      meta: current > 1 ? "Tahap selesai" : "Sedang dipilih",
      detail: `${record.cake} (${rupiah(record.basePrice)})`,
    },
    {
      label: "Form pemesanan",
      meta: current > 2 ? "Pesanan anda tercatat" : "Belum diisi",
      detail: `${record.sponge}, ${record.flavour} · ${record.method}`,
    },
    {
      label: "Tunggu konfirmasi harga",
      meta:
        current > 3
          ? "Harga telah dikonfirmasi"
          : current === 3
            ? "Menunggu konfirmasi admin"
            : "Belum diproses",
      detail:
        current > 3
          ? `Harga final ${rupiah(record.total)}`
          : "Admin meninjau detail desain & harga final",
    },
    {
      label: "Pembayaran",
      meta: record.paymentStatus,
      detail: `${record.paymentMethod} · ${rupiah(record.total)}`,
    },
    {
      label: "Pesananmu disiapkan",
      meta:
        current > 5
          ? "Kue selesai dibuat"
          : current === 5
            ? "Sedang diproses tim dapur"
            : "Belum diproses",
      detail: `${record.cake} · ${record.sponge} (${record.flavour})`,
    },
    {
      label: "Pesanan siap diterima",
      meta: step6Meta,
      detail:
        record.method === "Kurir"
          ? `Diantar ke ${record.address}`
          : "Ambil pesananmu di studio",
    },
  ];
}

export function getStatusBannerTitle(record, status) {
  if (record.status === "ready") {
    return record.method === "Kurir"
      ? "Kue siap diantar ke alamatmu"
      : "Kue siap diambil";
  }
  return status.title;
}

export function getStatusMessage(record, status) {
  const schedule = [
    record.date ? formatOrderDate(record.date) : "",
    record.time ? formatOrderTime(record.time) : "",
  ]
    .filter((part) => part && part !== "-")
    .join(" pukul ");

  if (record.status === "paid") {
    const pickup =
      record.method === "Kurir"
        ? "diantar ke alamat tujuan"
        : "diambil di studio";
    return `${status.note}${schedule ? ` Jadwal ${pickup} pada ${schedule}.` : ""}`;
  }

  if (record.status === "ready") {
    if (record.method === "Kurir") {
      return `${status.note} Kurir akan mengantar ke alamat tujuan${schedule ? ` pada ${schedule}` : ""}.`;
    }
    return `${status.note} Silakan ambil pesananmu di studio${schedule ? ` pada ${schedule}` : ""} dengan menunjukkan ID Pesanan kepada admin.`;
  }

  if (record.status === "shipped") {
    return `${status.note}${schedule ? ` Perkiraan tiba pada ${schedule}.` : ""} Pastikan ada penerima di lokasi saat kurir tiba.`;
  }

  if (record.status === "cancelled") {
    const reason = record.cancellationReason
      ? ` Alasan penolakan: ${record.cancellationReason}`
      : "";
    return `${status.note}${reason}`;
  }

  return status.note;
}
