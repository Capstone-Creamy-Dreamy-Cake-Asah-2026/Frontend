// Harga dan ukuran mengikuti desain Figma + Creamy Dreamy Pricelist
const s = (label, price, detail = '') => ({ label, price, detail })

export const products = [
  { id: 'bento', name: 'Bento', size: '10 cm', price: 60000, sizes: [s('Bento 10 cm', 60000)] },
  { id: 'boucake', name: 'Boucake', size: '10 cm - 15 cm', price: 100000, sizes: [s('Boucake 10 cm', 100000), s('Boucake 15 cm', 200000)] },
  { id: 'boucupcake', name: 'BouCupcake', size: '7 pcs', price: 150000, sizes: [s('Buket cupcake 7 pcs', 150000)] },
  { id: 'midi', name: 'Midi & Large', size: '15 cm', price: 160000, sizes: [s('Midi 15 cm', 160000, 'Diameter 15 cm, tinggi 8 cm'), s('Large 15 cm', 250000, 'Diameter 15 cm, tinggi 12–15 cm')] },
  { id: 'cupcake', name: 'Cupcake', size: '6 - 9 pcs', price: 110000, sizes: [s('Cupcake isi 6', 110000), s('Cupcake isi 9', 160000)] },
  { id: 'boucake-cupcake', name: 'Boucake + Cupcake', size: '10 cm - 15 cm', price: 140000, sizes: [s('Boucake + 2 cupcake', 140000)] },
  { id: 'whole', name: 'Whole & Large', size: '18 cm - 20 cm', price: 250000, sizes: [s('Whole 18 cm', 250000, 'Tinggi 8 cm'), s('Large 18 cm', 350000, 'Tinggi 12–15 cm'), s('Whole 20 cm', 300000, 'Tinggi 8 cm'), s('Large 20 cm', 410000, 'Tinggi 12–15 cm')] },
  { id: 'bento-cupcake', name: 'Bento + Cupcake', size: '1 Bento + 2 - 5 Cupcake', price: 100000, sizes: [s('Bento + 2 cupcake', 100000), s('Bento + 5 cupcake', 170000)] },
  { id: 'tier', name: '2 Tier Cake', size: '10 cm - 20 cm', price: 80000, sizes: [s('Mini 10 + 7 cm', 80000), s('15 + 10 cm', 300000), s('18 + 12 cm', 500000), s('20 + 14 cm', 600000)] },
  { id: 'custom', name: 'Custom Cake', size: '15 cm - 18 cm', price: 280000, sizes: [s('Custom 15 cm', 280000), s('Custom 18 cm', 400000)] },
  { id: 'jar', name: 'Jar Cake', size: '15 cm', price: 80000, sizes: [s('Jar cake 15 cm', 80000)] },
  { id: 'cheese', name: 'Cheese Cake', size: '15 cm', price: 200000, sizes: [s('Cheese cake 15 cm', 200000)] },
  { id: 'boucake-buah', name: 'Boucake Buah', size: '15 cm', price: 270000, sizes: [s('Boucake buah 15 cm', 270000)] },
  { id: 'dimsum', name: 'Dimsum Mentai', size: '8 - 20 pcs', price: 35000, sizes: [s('Isi 8 pcs', 35000), s('Isi 20 pcs', 100000)] },
]

export const sponges = [
  { name: 'Vanilla', extra: 0, image: '/img/sponge-vanilla.webp' },
  { name: 'Chocolate', extra: 15000, image: '/img/sponge-chocolate.webp' },
]

export const flavours = [
  { name: 'Cookies n Cream', desc: 'Vanilla cake + Oreo crumb and Cream', extra: 0 },
  { name: 'Vanilla Chocolate', desc: 'Vanilla cake + Chocolate Cream', extra: 0 },
  { name: 'Blueberry Cream', desc: 'Vanilla cake + Blueberry jam Cream', extra: 0 },
  { name: 'Vanilla Cheese', desc: 'Vanilla cake + Vanilla Cream Cheese', extra: 20000 },
  { name: 'Blueberry Cheese', desc: 'Vanilla cake + Blueberry Cream Cheese', extra: 20000 },
  { name: 'Double Chocolate', desc: 'Chocolate Cake + Chocolate Cream', extra: 15000 },
  { name: 'Peachy Shortcake', desc: 'Vanilla Cake + potongan buah peach', extra: 25000 },
  { name: 'Strawberry Shortcake', desc: 'Vanilla Cake + potongan buah strawberry', extra: 25000 },
  { name: 'Mandarine Orange Cake', desc: 'Vanilla Cake + potongan buah mandarine orange', extra: 25000 },
]
