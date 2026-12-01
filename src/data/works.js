const base = [
  { name: 'Vintage Strawberry', image: '/img/karya-strawberry.webp', meta: 'Midi 15 cm · 18 Des 2026', type: 'Midi cake', size: '15 cm', date: '2026-12-18', price: 200000, productId: 'midi' },
  { name: 'Chocolate', image: '/img/karya-chocolate.webp', meta: 'Whole cake · 16 Des 2026', type: 'Whole cake', size: '18 cm', date: '2026-12-16', price: 300000, productId: 'whole' },
  { name: 'Pink Bouquet', image: '/img/karya-bouquet.webp', meta: 'Bouquet · 12 Des 2026', type: 'Bouquet', size: '7 pcs', date: '2026-12-12', price: 150000, productId: 'boucupcake' },
]

// Data contoh: ganti dengan data dari database/API nantinya
const order = [0, 1, 2, 0, 2, 1, 2, 0, 1, 2, 1, 0]

export const works = order.map((i, n) => ({ ...base[i], id: String(n + 1), base: 'Vanilla', flavour: 'Cookies n Cream' }))
