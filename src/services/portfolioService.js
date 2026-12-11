import api from './api';

// Helper format tanggal ISO ("2026-11-28") menjadi "28 Nov 2026"
function formatDateIndo(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function parseImageUrls(value) {
  if (Array.isArray(value)) {
    return value.filter((url) => typeof url === 'string' && url.trim());
  }
  if (typeof value !== 'string' || !value.trim()) return [];

  const raw = value.trim();
  if (raw.startsWith('[')) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((url) => typeof url === 'string' && url.trim())
        : [];
    } catch {
      return [];
    }
  }
  if (raw.startsWith('{') && raw.endsWith('}')) {
    return raw
      .slice(1, -1)
      .split(',')
      .map((url) => url.replace(/^"|"$/g, '').trim())
      .filter(Boolean);
  }
  return [raw];
}

// Menyamakan struktur response backend ke format yang dipakai WorkCard & WorkDetail
function mapPortfolioItem(item) {
  const responseImages = parseImageUrls(item.images);
  const images =
    responseImages.length > 0 ? responseImages : parseImageUrls(item.image_url);
  const imageUrl =
    images[0] || item.image || item.imageUrl || '/img/karya-strawberry.webp';

  const typeSpec = item.cakeTypeSpec || item.cake_type_spec || item.type || 'Custom Cake';
  const rawDate = item.completionDate || item.completion_date || item.createdAt || '';
  const formattedDate = formatDateIndo(rawDate);

  return {
    id: String(item.id),
    name: item.name || 'Kue Tanpa Nama',
    image: imageUrl,
    images: images.length > 0 ? images : [imageUrl],
    meta: [typeSpec, formattedDate].filter(Boolean).join(' · '),
    type: item.categoryName || item.category?.name || typeSpec,
    size: typeSpec,
    date: rawDate ? String(rawDate).slice(0, 10) : '',
    price: Number(item.realizedPrice ?? item.realized_price ?? item.price ?? 0),
    base: item.baseCake || item.base_cake || item.base || '-',
    flavour: item.flavor || item.flavour || '-',
    productId: item.productId || item.categoryId || '',
  };
}

export async function fetchPortfolios() {
  const response = await api.get('/catalog/portfolios');
  // Mengantisipasi struktur response { status: 'success', data: [...] } atau { data: { portfolios: [...] } }
  const payload = response.data?.data;
  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.portfolios)
      ? payload.portfolios
      : [];

  return list.map(mapPortfolioItem);
}

export async function fetchPortfolioById(id) {
  const response = await api.get(`/catalog/portfolios/${id}`);
  const payload = response.data?.data;
  const item = payload?.portfolio || payload;
  return item ? mapPortfolioItem(item) : null;
}