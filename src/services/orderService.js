import api from './api';
import { extractPerCakeThemesAndNote } from '../utils/orderStatus.js';

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(val) {
  return typeof val === 'string' && UUID_REGEX.test(val.trim());
}

function mapDeliveryMethod(method) {
  return method === 'Kurir' ? 'driver_toko' : 'self_pickup';
}

export function mapBackendStatus(backendStatus) {
  switch ((backendStatus || '').toLowerCase()) {
    case 'pending_confirmation':
      return 'waiting';
    case 'confirmed':
    case 'pending_payment':
      return 'confirmed';
    case 'in_production':
      return 'paid';
    case 'ready':
      return 'ready';
    case 'shipped':
      return 'shipped';
    case 'completed':
      return 'completed';
    case 'cancelled':
      return 'cancelled';
    case 'failed':
      return 'failed';
    default:
      return 'waiting';
  }
}

export function mapBackendOrderToFrontend(raw) {
  if (!raw) return null;

  const status = mapBackendStatus(raw.order_status);
  const paymentIsComplete = ['paid', 'ready', 'shipped', 'completed'].includes(status);
  const items = Array.isArray(raw.items) ? raw.items : [];
  const firstItem = items[0] || {};
  const { themesByCake, notesByCake, generalNote } = extractPerCakeThemesAndNote(
    raw.customer_notes,
  );

  const mappedItems = items.map((it, idx) => {
    const opts = Array.isArray(it.options) ? it.options : [];
    const spongeOpt = opts.find((o) => ['base_cake', 'sponge', 'base'].includes((o.option_group || '').toLowerCase()));
    const flavourOpt = opts.find((o) => ['flavor', 'flavour', 'filling'].includes((o.option_group || '').toLowerCase()));
    const qty = Math.max(1, Number(it.quantity) || 1);
    const unitPrice = Number(it.unit_price || 0);
    const spongeExtra = Number(spongeOpt?.price_at_order || 0);
    const flavourExtra = Number(flavourOpt?.price_at_order || 0);
    const itemTheme =
      themesByCake[idx + 1] || (items.length === 1 ? (raw.occasion_type || '') : '');
    const itemNote = notesByCake[idx + 1] || (idx === 0 ? generalNote : '');

    return {
      productName: it.product_name || it.variant_name || 'Custom Cake',
      cake: it.variant_name || it.product_name || 'Custom Cake',
      basePrice: unitPrice,
      quantity: qty,
      sponge: spongeOpt?.name || 'Vanilla',
      spongeExtra,
      flavour: flavourOpt?.name || '-',
      flavourExtra,
      theme: itemTheme,
      color: it.dominant_color || '-',
      text: it.cake_text || '-',
      note: itemNote,
      referenceImageUrl: it.reference_image_url || '',
      subtotal: Number(it.subtotal) || (unitPrice + spongeExtra + flavourExtra) * qty,
    };
  });

  const firstMapped = mappedItems[0] || {};
  const extra = Number(raw.additional_fee || 0) + Number(raw.shipping_fee || 0);
  const total = Number(raw.total_amount || 0);

  const cakeSummary = mappedItems.length > 1
    ? mappedItems.map((it) => `${it.cake} (×${it.quantity})`).join(', ')
    : firstMapped.quantity > 1
      ? `${firstMapped.cake || 'Custom Cake'} (×${firstMapped.quantity})`
      : (firstMapped.cake || 'Custom Cake');

  return {
    uuid: raw.id,
    id: (raw.order_code || '').toUpperCase(),
    status,
    backendStatus: raw.order_status,
    cake: cakeSummary,
    basePrice: firstMapped.basePrice || 0,
    sponge: firstMapped.sponge || 'Vanilla',
    spongeExtra: firstMapped.spongeExtra || 0,
    flavour: firstMapped.flavour || '-',
    flavourExtra: firstMapped.flavourExtra || 0,
    theme: raw.occasion_type || '',
    color: firstItem.dominant_color || '-',
    text: firstItem.cake_text || '-',
    reference: mappedItems.map((it) => it.referenceImageUrl).filter(Boolean).join(', ') || '-',
    date: raw.delivery_date_iso || raw.delivery_date || '',
    formattedDate: raw.delivery_date || '',
    time: (raw.delivery_time || '').slice(0, 5),
    method: raw.delivery_method === 'self_pickup' ? 'Ambil Sendiri' : 'Kurir',
    address: raw.delivery_address || '-',
    note: raw.customer_notes || '-',
    customerName: raw.customer_name || '',
    customerEmail: raw.customer_email || '',
    customerPhone: raw.customer_phone || '',
    cancellationReason: raw.cancellation_reason || '',
    items: mappedItems,
    extra,
    shippingFee: Number(raw.shipping_fee || 0),
    additionalFee: Number(raw.additional_fee || 0),
    total,
    paymentStatus: paymentIsComplete ? 'Lunas' : status === 'waiting' ? 'Belum tersedia' : 'Belum dibayar',
    paymentMethod: 'Midtrans (VA / QRIS / E-Wallet)',
    paymentCode: 'midtrans',
  };
}

export async function submitOrderToBackend({ order, itemSummaries, products = [], sponges, flavours, filesByUid }) {
  const formData = new FormData();

  const themes = itemSummaries.map(({ item }) => item.theme).filter(Boolean);
  const occasionSummary = [...new Set(themes)].join(', ');

  const perCakeEntries = [];
  itemSummaries.forEach(({ index, item, product }) => {
    const cleanTheme = String(item.theme || '').trim();
    const cleanNote = String(item.note || '').trim();
    if (cleanTheme && itemSummaries.length > 1) {
      perCakeEntries.push(`Kue #${index + 1} (${product.name}): tema ${cleanTheme}`);
    }
    if (cleanNote) {
      perCakeEntries.push(`Kue #${index + 1} (${product.name}): catatan ${cleanNote}`);
    }
  });
  const combinedNotes = perCakeEntries.join(' | ');

  const payloadItems = itemSummaries.map(({ item, product, size }) => {
    // Pastikan productId & variantId adalah UUID asli dari Supabase (fallback cari berdasarkan nama jika ID lama masih 'bento')
    const matchedProd = isUuid(product.id)
      ? product
      : products.find((p) => isUuid(p.id) && p.name.toLowerCase() === (product.name || '').toLowerCase()) || product;

    const matchedSize = isUuid(size.id)
      ? size
      : matchedProd?.sizes?.find((s) => isUuid(s.id) && s.label.toLowerCase() === (size.label || '').toLowerCase()) || size;

    if (!isUuid(matchedProd?.id)) {
      throw new Error(
        `Data produk "${product.name}" belum tersinkron dengan server. Pastikan Backend aktif lalu refresh halaman.`
      );
    }

    const spongeObj = sponges.find(
      (s) => s.name.toLowerCase() === String(item.sponge || '').toLowerCase()
    );
    const flavourObj = flavours.find(
      (f) => f.name.toLowerCase() === String(item.flavour || '').toLowerCase()
    );

    const options = [];
    if (spongeObj && isUuid(spongeObj.id)) {
      options.push({
        optionId: spongeObj.id,
        priceAtOrder: Number(spongeObj.extra || 0),
      });
    }
    if (flavourObj && isUuid(flavourObj.id)) {
      options.push({
        optionId: flavourObj.id,
        priceAtOrder: Number(flavourObj.extra || 0),
      });
    }

    const qty = Math.max(1, Number(item.quantity) || 1);
    const unitPrice = Number(matchedSize.price || 0);

    return {
      productId: matchedProd.id,
      variantId: isUuid(matchedSize?.id) ? matchedSize.id : null,
      quantity: qty,
      dominantColor: item.color || 'Cerah',
      cakeText: item.text || '',
      referenceImageUrl: item.referenceImage || '',
      unitPrice,
      subtotal: unitPrice * qty,
      options,
    };
  });

  formData.append('name', order.name.trim());
  formData.append('email', order.email.trim());
  formData.append('phone', order.whatsapp.replace(/\s+/g, '').trim());
  formData.append('deliveryDate', order.date);
  formData.append('deliveryTime', order.time);
  formData.append('deliveryMethod', mapDeliveryMethod(order.method));
  formData.append('deliveryAddress', order.method === 'Kurir' ? (order.address || '') : '');
  formData.append('occasionType', occasionSummary);
  formData.append('customerNotes', combinedNotes);
  formData.append('items', JSON.stringify(payloadItems));

  const imageItemIndexes = [];
  let totalFilesAppended = 0;

  itemSummaries.forEach(({ index, item }) => {
    const uid = item.uid || String(index);
    const tabFiles = filesByUid[uid] || [];
    for (const file of tabFiles) {
      if (totalFilesAppended >= 5) break;
      formData.append('images', file);
      imageItemIndexes.push(index);
      totalFilesAppended += 1;
    }
  });

  if (imageItemIndexes.length > 0) {
    formData.append('imageItemIndexes', JSON.stringify(imageItemIndexes));
  }

  const res = await api.post('/orders', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return res.data?.data;
}

export async function fetchOrderByCode(orderCode) {
  const cleanCode = orderCode.replace(/^#/, '').trim();
  const res = await api.get(`/orders/track/${encodeURIComponent(cleanCode)}`);
  return mapBackendOrderToFrontend(res.data?.data);
}

export async function cancelOrderByCode(orderCode) {
  const cleanCode = orderCode.replace(/^#/, '').trim();
  const res = await api.put(
    `/orders/track/${encodeURIComponent(cleanCode)}/cancel`,
    {},
  );
  return res.data?.data;
}

export async function createMidtransPayment(orderUuid) {
  const res = await api.post(`/orders/${encodeURIComponent(orderUuid)}/payments`);
  return res.data?.data; // { snapToken, redirectUrl }
}

export async function refreshMidtransPaymentStatus(orderUuid) {
  const res = await api.post(
    `/orders/${encodeURIComponent(orderUuid)}/payments/refresh`,
  );
  return res.data?.data;
}