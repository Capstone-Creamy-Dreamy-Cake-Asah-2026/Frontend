export function formatRupiah(amount) {
  return `Rp${amount.toLocaleString('id-ID')}`;
}

// Mengambil angka dari teks isian, misalnya "Rp160.000" -> 160000 (maks. 9 digit).
export function parseRupiah(text) {
  return Number(text.replace(/\D/g, '').slice(0, 9)) || 0;
}
