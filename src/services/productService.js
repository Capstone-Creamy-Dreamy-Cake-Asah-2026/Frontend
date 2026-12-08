import api from './api';
import {
  products as fallbackProducts,
  sponges as fallbackSponges,
  flavours as fallbackFlavours,
} from '../data/products.js';

// Fallback gambar lokal berdasarkan nama produk jika image_url di Supabase masih NULL
function resolveProductImage(item) {
  const url = item.image_url || item.imageUrl || item.image;
  if (url) return url;

  const lower = (item.name || '').toLowerCase();
  if (lower.includes('bento') && lower.includes('cupcake')) return '/img/menu-bento-cupcake.webp';
  if (lower.includes('bento')) return '/img/menu-bento.webp';
  if (lower.includes('boucake') && lower.includes('buah')) return '/img/menu-boucake-buah.webp';
  if (lower.includes('boucake') && lower.includes('cupcake')) return '/img/menu-boucake-cupcake.webp';
  if (lower.includes('boucake')) return '/img/menu-boucake.webp';
  if (lower.includes('boucupcake')) return '/img/menu-boucupcake.webp';
  if (lower.includes('cupcake')) return '/img/menu-cupcake.webp';
  if (lower.includes('midi') || lower.includes('korean cake')) return '/img/menu-midi.webp';
  if (lower.includes('whole')) return '/img/menu-whole.webp';
  if (lower.includes('tier')) return '/img/menu-tier.webp';
  if (lower.includes('jar')) return '/img/menu-jar.webp';
  if (lower.includes('cheese')) return '/img/menu-cheese.webp';
  if (lower.includes('dimsum')) return '/img/menu-dimsum.webp';
  if (lower.includes('custom')) return '/img/menu-custom.webp';
  return '/img/harga-cake.webp';
}

function mapVariant(v) {
  const label = v.variant_name || v.variantName || v.name || v.label || 'Standar';
  const sizeSpec = v.size_spec || v.sizeSpec || '';
  const notes = v.notes || v.description || v.detail || '';
  const price = Number(v.base_price ?? v.basePrice ?? v.price ?? 0);

  return {
    id: v.id,
    label,
    sizeSpec,
    price,
    detail: [sizeSpec, notes].filter(Boolean).join(' · '),
  };
}

function mapProduct(item, variants = []) {
  const rawList = variants.length
    ? variants
    : Array.isArray(item.variants)
      ? item.variants
      : [];

  const activeVariants = rawList.filter((v) => v.is_active !== false);

  const mappedSizes = activeVariants.length
    ? activeVariants.map(mapVariant)
    : [{ id: item.id, label: item.name || 'Standar', sizeSpec: '', price: Number(item.base_price ?? item.basePrice ?? 0), detail: '' }];

  const minPrice = mappedSizes.length
    ? Math.min(...mappedSizes.map((s) => s.price))
    : Number(item.base_price ?? item.basePrice ?? 0);

  const specs = [...new Set(mappedSizes.map((s) => s.sizeSpec).filter(Boolean))];
  const sizeSummary = specs.length > 1
    ? `${specs[0]} - ${specs[specs.length - 1]}`
    : specs[0] || mappedSizes.map((s) => s.label).slice(0, 2).join(', ');

  return {
    id: String(item.id),
    name: item.name || 'Produk Kue',
    size: sizeSummary,
    price: minPrice,
    image: resolveProductImage(item),
    sizes: mappedSizes,
  };
}

export async function fetchProductsWithVariants() {
  const res = await api.get('/products');
  const payload = res.data?.data;
  const rawProducts = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.products)
      ? payload.products
      : [];

  if (!rawProducts.length) return fallbackProducts;

  const fullProducts = await Promise.all(
    rawProducts.map(async (prod) => {
      try {
        const varRes = await api.get(`/products/${prod.id}/variants`);
        const varPayload = varRes.data?.data;
        const rawVariants = Array.isArray(varPayload)
          ? varPayload
          : Array.isArray(varPayload?.variants)
            ? varPayload.variants
            : [];
        return mapProduct(prod, rawVariants);
      } catch {
        return mapProduct(prod, []);
      }
    })
  );

  return fullProducts;
}

function resolveOptionImage(name, group) {
  const lower = (name || '').toLowerCase();
  if (group === 'base_cake') {
    return lower.includes('chocolate') ? '/img/sponge-chocolate.webp' : '/img/sponge-vanilla.webp';
  }
  if (lower.includes('cookies')) return '/img/flavour-cookies-n-cream.webp';
  if (lower.includes('vanilla chocolate')) return '/img/flavour-vanilla-chocolate.webp';
  if (lower.includes('blueberry cream')) return '/img/flavour-blueberry-cream.webp';
  if (lower.includes('vanilla cheese')) return '/img/flavour-vanilla-cheese.webp';
  if (lower.includes('blueberry cheese')) return '/img/flavour-blueberry-cheese.webp';
  if (lower.includes('double chocolate')) return '/img/flavour-double-chocolate.webp';
  if (lower.includes('peach')) return '/img/flavour-peachy-shortcake.webp';
  if (lower.includes('strawberry')) return '/img/flavour-strawberry-shortcake.webp';
  if (lower.includes('mandarine') || lower.includes('orange')) return '/img/flavour-mandarine-orange-cake.webp';
  return '/img/flavour-cookies-n-cream.webp';
}

export async function fetchCustomizeOptions() {
  const res = await api.get('/customize-options');
  const payload = res.data?.data;
  const list = Array.isArray(payload)
    ? payload
    : Array.isArray(payload?.options)
      ? payload.options
      : [];

  if (!list.length) {
    return { sponges: fallbackSponges, flavours: fallbackFlavours, rawOptions: [] };
  }

  const activeList = list.filter((opt) => opt.is_active !== false);

  const spongeList = activeList
    .filter((opt) => ['base_cake', 'sponge', 'base'].includes((opt.option_group || opt.optionGroup || '').toLowerCase()))
    .map((opt) => ({
      id: opt.id,
      name: opt.name,
      extra: Number(opt.additional_price ?? opt.additionalPrice ?? 0),
      image: resolveOptionImage(opt.name, 'base_cake'),
    }));

  const flavourList = activeList
    .filter((opt) => ['flavor', 'flavour', 'filling'].includes((opt.option_group || opt.optionGroup || '').toLowerCase()))
    .map((opt) => ({
      id: opt.id,
      name: opt.name,
      desc: opt.description || '',
      extra: Number(opt.additional_price ?? opt.additionalPrice ?? 0),
      image: resolveOptionImage(opt.name, 'flavor'),
    }));

  return {
    sponges: spongeList.length ? spongeList : fallbackSponges,
    flavours: flavourList.length ? flavourList : fallbackFlavours,
    rawOptions: activeList,
  };
}