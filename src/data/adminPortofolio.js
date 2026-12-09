import bouquetCake from '../assets/admin/portfolio-bouquet.png';
import chocolateCake from '../assets/admin/portfolio-chocolate.png';
import vintageCake from '../assets/admin/vintage-cake-reference.png';

export const PAGE_SIZE = 4;
export const MOBILE_PAGE_SIZE = 3;
export const TOTAL_WORKS = 50;
export const PAGE_COUNT = 8;

export const sortOptions = ['Terbaru', 'Terlama'];
export const visibilityOptions = ['Terbit', 'Draf'];

// Desain desktop dan mobile memakai data contoh yang berbeda.
export const works = [
  { id: 'karya-1', title: 'Vintage Strawberry', detail: 'Midi 15 cm · 18 Des 2026', image: vintageCake },
  { id: 'karya-2', title: 'Vintage Strawberry', detail: 'Midi 15 cm · 18 Des 2026', image: vintageCake },
  { id: 'karya-3', title: 'Vintage Strawberry', detail: 'Midi 15 cm · 18 Des 2026', image: vintageCake },
  { id: 'karya-4', title: 'Vintage Strawberry', detail: 'Midi 15 cm · 18 Des 2026', image: vintageCake },
];

export const mobileWorks = [
  { id: 'karya-m1', title: 'Vintage Strawberry', detail: 'Midi 15 cm · 18 Des 2026', image: vintageCake },
  { id: 'karya-m2', title: 'Chocolate', detail: 'Whole cake · 16 Des 2026', image: chocolateCake },
  { id: 'karya-m3', title: 'Pink Bouquet', detail: 'Bouquet · 12 Des 2026', image: bouquetCake },
];

export const initialPhotos = [
  { id: 'foto-1', name: 'referensi-vintage.jpg', size: '1,2 MB', src: vintageCake },
];

export const formDefaults = {
  title: 'Vintage Strawberry',
  category: 'Ulang tahun · Vintage',
  baseCake: 'Chocolate',
  flavor: 'Cookies n Cream',
  finishedDate: '18 Desember 2026',
  price: 200000,
};