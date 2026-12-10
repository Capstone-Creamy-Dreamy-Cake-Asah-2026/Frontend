import reference1 from '../assets/admin/reference-1.png';
import reference2 from '../assets/admin/reference-2.png';

export const orderDetail = {
  id: '#C-12345',
  status: 'konfirmasi',
  paymentConfirmed: false,
  basePrice: 160000,
  extraFee: 40000,
  estimate: 'Rp150.000',
  mobileEstimate: 'Rp160.000',
  references: [
    { id: 'ref-1', fileName: 'Referensi-vintage.jpg', src: reference1, alt: 'Referensi desain 1' },
    { id: 'ref-2', fileName: 'Referensi-2.jpg', src: reference2, alt: 'Referensi desain 2' },
  ],
};

export const invoiceRows = [
  { label: 'Jenis kue', value: 'Midi 15 cm', amount: 'Rp150.000', mobile: { amount: 'Rp150.000' } },
  { label: 'Kue dasar', value: 'Vanilla', amount: '0' },
  { label: 'Rasa kue', value: 'Cookies n Cream', amount: '0' },
  { label: 'Tema/warna', value: 'Vintage/Cerah', amount: '0' },
  { label: 'Tulisan di kue', value: 'HBD BUBUBB <3', mobile: { value: 'HBD BUBUBB <3' } },
  {
    label: 'Referensi desain',
    value: 'Referensi-vintage.jpg',
    isReferenceLink: true,
    mobile: { value: 'Referensi-vintage.jpg' },
  },
  { label: 'Tanggal penerimaan', value: '20 Desember 2026' },
  { label: 'Jam', value: '12.00 WIB', mobile: { value: '12.00 WIB' } },
  { label: 'Jenis penerimaan', value: 'Ambil Sendiri', amount: '0' },
  { label: 'Alamat', value: '-' },
  { label: 'Catatan tambahan', value: 'Tanpa lilin angka' },
];