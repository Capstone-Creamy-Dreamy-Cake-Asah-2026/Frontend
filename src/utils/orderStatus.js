import { rupiah } from '../data/format.js'

export const EXTRA = 25000

const STATUS_ALIASES = {
  dikirim: 'shipped',
}

export const statusDetails = {
  waiting: {
    step: 3,
    confirmPageTitle: 'Permintaan kuemu sudah terkirim!',
    pageTitle: 'Admin sedang memeriksa pesananmu!',
    title: 'Menunggu konfirmasi admin',
    note: 'Admin sedang meninjau desain, harga, dan jadwal pengambilanmu. Notifikasi akan dikirim melalui WhatsApp atau email.',
  },
  confirmed: {
    step: 4,
    confirmPageTitle: 'Selangkah lagi menuju kue impianmu',
    pageTitle: 'Harga final telah dikonfirmasi admin',
    title: 'Harga final telah dikonfirmasi admin',
    note: 'Harga final sudah dikonfirmasi. Silakan selesaikan pembayaran agar pesananmu segera disiapkan.',
  },
  paid: {
    step: 5,
    confirmPageTitle: 'Kue manismu sedang disiapkan',
    pageTitle: 'Kue manismu sedang disiapkan',
    title: 'Pesananmu sedang disiapkan',
    note: 'Pembayaran sudah diterima. Pesananmu sedang dibuat oleh tim dapur.',
  },
  ready: {
    step: 6,
    confirmPageTitle: 'Kue manismu siap diterima!',
    pageTitle: 'Kue manismu siap diterima',
    title: 'Kue siap diterima',
    note: 'Pesanan selesai dibuat dan dikemas rapi.',
  },
  shipped: {
    step: 6,
    confirmPageTitle: 'Kue manismu sedang dikirim!',
    pageTitle: 'Kue manismu sedang dikirim',
    title: 'Pesanan sedang dikirim',
    note: 'Kurir kami sedang mengantar pesananmu ke alamat tujuan.',
  },
  completed: {
    step: 6,
    confirmPageTitle: 'Terima kasih sudah memesan!',
    pageTitle: 'Terima kasih sudah memesan!',
    title: 'Pesanan telah diterima',
    note: 'Semoga kuenya bikin momen spesialmu makin berkesan. Jangan lupa simpan di suhu ruang sejuk atau kulkas sebelum disajikan, ya!',
  },
}

export const normalizeOrderId = (value) => value.replace(/^#/, '').trim().toUpperCase()

export const normalizeStatus = (status) => STATUS_ALIASES[status] ?? status

export function resolveOrderRecord(normalizedId, currentOrder, demoOrders, override) {
  if (!normalizedId) return { record: null, isContextOrder: false }

  const isContextOrder = currentOrder?.id === normalizedId
  const baseRecord = isContextOrder ? currentOrder : (demoOrders[normalizedId] ?? null)
  if (!baseRecord) return { record: null, isContextOrder }
  if (!override) return { record: baseRecord, isContextOrder }

  const mergedStatus = normalizeStatus(override.status ?? baseRecord.status)
  const paymentCode = override.paymentCode
    ?? baseRecord.paymentCode
    ?? (baseRecord.paymentMethod === 'QRIS' ? 'qris' : 'va')
  const paymentIsComplete = ['paid', 'ready', 'shipped', 'completed'].includes(mergedStatus)

  return {
    isContextOrder,
    record: {
      ...baseRecord,
      ...override,
      status: mergedStatus,
      paymentCode,
      paymentMethod: paymentCode === 'qris' ? 'QRIS' : 'Virtual Account',
      paymentStatus: paymentIsComplete ? 'Lunas' : mergedStatus === 'waiting' ? 'Belum tersedia' : 'Belum dibayar',
    },
  }
}

export const formatOrderDate = (date) => (date
  ? new Date(`${date}T00:00`).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  : '-')

export const formatOrderTime = (time) => (time ? `${time.replace(':', '.')} WIB` : '-')

export function getCurrentOrderRecord(order, estimate, size, spongeExtra, flavourExtra) {
  const status = normalizeStatus(order.status)
  if (!statusDetails[status] || !order.id) return null

  const paymentIsComplete = ['paid', 'ready', 'shipped', 'completed'].includes(status)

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
    reference: order.files.join(', ') || order.reference || '-',
    date: order.date,
    time: order.time,
    method: order.method,
    address: order.address || '-',
    note: order.note || '-',
    extra: status === 'waiting' ? 0 : EXTRA,
    total: status === 'waiting' ? estimate : estimate + EXTRA,
    paymentStatus: paymentIsComplete ? 'Lunas' : status === 'waiting' ? 'Belum tersedia' : 'Belum dibayar',
    paymentMethod: order.payment === 'qris' ? 'QRIS' : 'Virtual Account',
    paymentCode: order.payment === 'qris' ? 'qris' : 'va',
  }
}

export function getSummaryRows(record) {
  const items = Array.isArray(record.items) && record.items.length > 0 ? record.items : null

  const formatReferenceCount = (value) => {
    if (!value || value === '-') return '-'
    const urls = value.split(',').map((url) => url.trim()).filter(Boolean)
    return urls.length > 1 ? `${urls.length} gambar referensi` : '1 gambar referensi'
  }

  const itemRows = items
    ? items.flatMap((it, idx) => {
        const group = items.length > 1 ? idx + 1 : null
        const meta = group ? { group } : null
        const extras = (it.spongeExtra + it.flavourExtra) * it.quantity

        return [
          ['Jenis kue', it.quantity > 1 ? `${it.cake} (×${it.quantity})` : it.cake, rupiah(it.basePrice * it.quantity), meta],
          ['Kue dasar', it.sponge, it.spongeExtra ? rupiah(it.spongeExtra * it.quantity) : '0', meta],
          ['Rasa kue', it.flavour, it.flavourExtra ? rupiah(it.flavourExtra * it.quantity) : '0', meta],
          ...(it.color && it.color !== '-' ? [['Warna', it.color, '0', meta]] : []),
          ...(it.text && it.text !== '-' ? [['Tulisan di kue', it.text, undefined, meta]] : []),
          ...(items.length > 1 && it.referenceImageUrl ? [['Referensi desain', formatReferenceCount(it.referenceImageUrl), undefined, meta]] : []),
          ...(extras === 0 ? [] : []),
        ]
      })
    : [
        ['Jenis kue', record.cake, rupiah(record.basePrice)],
        ['Kue dasar', record.sponge, record.spongeExtra ? rupiah(record.spongeExtra) : '0'],
        ['Rasa kue', record.flavour, record.flavourExtra ? rupiah(record.flavourExtra) : '0'],
        ['Tulisan di kue', record.text || '-'],
      ]

  return [
    ...itemRows,
    ['Tema/warna', [record.theme, record.color].filter(Boolean).join('/'), '0'],
    ...(!items || items.length <= 1 ? [['Referensi desain', record.reference || '-']] : []),
    ['Tanggal penerimaan', record.formattedDate || formatOrderDate(record.date)],
    ['Jam', formatOrderTime(record.time)],
    ['Jenis penerimaan', record.method],
    ['Alamat', record.address || '-'],
    ['Catatan tambahan', record.note || '-'],
  ]
}

export function getOrderSteps(record, current) {
  const pickupDate = formatOrderDate(record.date)
  const pickupTime = record.time ? record.time.replace(':', '.') : ''
  const schedule = [pickupDate !== '-' ? pickupDate : '', pickupTime ? `${pickupTime} WIB` : '']
    .filter(Boolean)
    .join(' · ')

  const step6Meta = record.status === 'completed'
    ? 'Pesanan sudah diterima'
    : record.status === 'shipped'
      ? 'Sedang dikirim oleh kurir'
      : current === 6
        ? (record.method === 'Kurir' ? 'Siap dikirim ke alamatmu' : 'Pesanan siap diambil')
        : schedule
          ? `Jadwal: ${schedule}`
          : 'Menunggu jadwal selesai'

  return [
    {
      label: 'Pilih jenis cake dan ukuran',
      meta: current > 1 ? 'Tahap selesai' : 'Sedang dipilih',
      detail: `${record.cake} (${rupiah(record.basePrice)})`,
    },
    {
      label: 'Form pemesanan',
      meta: current > 2 ? 'Pesanan anda tercatat' : 'Belum diisi',
      detail: `${record.sponge}, ${record.flavour} · ${record.method}`,
    },
    {
      label: 'Tunggu konfirmasi harga',
      meta: current > 3 ? 'Harga telah dikonfirmasi' : current === 3 ? 'Menunggu konfirmasi admin' : 'Belum diproses',
      detail: current > 3 ? `Harga final ${rupiah(record.total)}` : 'Admin meninjau detail desain & harga final',
    },
    {
      label: 'Pembayaran',
      meta: record.paymentStatus,
      detail: `${record.paymentMethod} · ${rupiah(record.total)}`,
    },
    {
      label: 'Pesananmu disiapkan',
      meta: current > 5 ? 'Kue selesai dibuat' : current === 5 ? 'Sedang diproses tim dapur' : 'Belum diproses',
      detail: `${record.cake} · ${record.sponge} (${record.flavour})`,
    },
    {
      label: 'Pesanan siap diterima',
      meta: step6Meta,
      detail: record.method === 'Kurir' ? `Diantar ke ${record.address}` : 'Ambil pesananmu di studio',
    },
  ]
}

export function getStatusBannerTitle(record, status) {
  if (record.status === 'ready') {
    return record.method === 'Kurir' ? 'Kue siap diantar ke alamatmu' : 'Kue siap diambil di studio'
  }
  return status.title
}

export function getStatusMessage(record, status) {
  const schedule = [
    record.date ? formatOrderDate(record.date) : '',
    record.time ? formatOrderTime(record.time) : '',
  ].filter((part) => part && part !== '-').join(' pukul ')

  if (record.status === 'paid') {
    const pickup = record.method === 'Kurir' ? 'diantar ke alamat tujuan' : 'diambil di studio'
    return `${status.note}${schedule ? ` Jadwal ${pickup} pada ${schedule}.` : ''}`
  }

  if (record.status === 'ready') {
    if (record.method === 'Kurir') {
      return `${status.note} Kurir akan mengantar ke alamat tujuan${schedule ? ` pada ${schedule}` : ''}.`
    }
    return `${status.note} Silakan ambil pesananmu di studio${schedule ? ` pada ${schedule}` : ''} dengan menunjukkan ID Pesanan kepada admin.`
  }

  if (record.status === 'shipped') {
    return `${status.note}${schedule ? ` Perkiraan tiba pada ${schedule}.` : ''} Pastikan ada penerima di lokasi saat kurir tiba.`
  }

  return status.note
}
