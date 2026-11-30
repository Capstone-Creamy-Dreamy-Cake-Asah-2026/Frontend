# design.md — Creamy Dreamy Cake

Dokumen desain yang diekstrak dari file Figma **CREAMY-DREAMY-CAKE** (file key `WuAjLv3jqs2Xtj4SkW8bZO`, halaman "Page 1").
Semua nilai di bawah diambil langsung dari node Figma. Bagian yang bersifat saran, bukan data Figma, ditandai **[Catatan]**.

---

## 1. Ringkasan produk

Creamy Dreamy Cake adalah studio kue custom (Korean cake, bento cake, boucake, cupcake, 2 tier cake) di Cileunyi, Kab. Bandung. Produk ini terdiri dari tiga bagian:

| Bagian | Pengguna | Tujuan |
|---|---|---|
| **Landing page & galeri** | Calon pelanggan | Mengenal studio, melihat karya, melihat harga mulai dari, lalu memesan |
| **Alur pemesanan pelanggan** | Pelanggan (tanpa login) | Pilih jenis & ukuran, isi form, tunggu konfirmasi harga, bayar, lacak pesanan |
| **Admin Studio** | Tim studio | Kelola pesanan, konfirmasi harga, kelola galeri karya, kirim pengingat momen spesial |

Tambahan: widget chat **Creamy AI** (asisten kue 24/7) yang memberi estimasi harga.

### Prinsip yang tampak dari desain dan copy

1. **Galeri, bukan katalog.** Karya yang tampil adalah riwayat pesanan, bukan produk siap beli. Copy eksplisit: *"Ini adalah galeri karya, bukan produk siap beli."*
2. **Harga selalu "mulai dari" atau estimasi.** Harga final dikonfirmasi admin sebelum pembayaran. Pembayaran baru tersedia setelah harga dikonfirmasi.
3. **Tanpa login.** Pelanggan melacak pesanan dengan ID Pesanan dari email atau WhatsApp.
4. **Privasi pelanggan.** Pengingat hanya dikirim ke pelanggan yang setuju. Foto karya hanya dipublikasikan bila ada izin pelanggan.
5. **Hangat dan personal.** Judul memakai font tulisan tangan, sudut membulat, dan ornamen bergelombang.

---

## 2. Design tokens

### 2.1 Warna

Palet inti hanya berisi 4 warna. Seluruh landing page, alur pelanggan, mobile, dan admin memakai palet ini.

| Token (usulan) | Hex | Peran |
|---|---|---|
| `color-primary` | `#7E2F36` | Burgundy. Teks utama, tombol utama, border, sidebar admin, section "Cara Pesan", blok data admin |
| `color-accent` | `#D94F5C` | Rose/coral. Latar section "Mulai dari Harga", footer, top bar admin, lingkaran nomor, teks sekunder |
| `color-surface` | `#FFE9E9` | Blush. Latar halaman, kartu terpilih, hover, chip netral |
| `color-white` | `#FFFFFF` | Kartu, input, tombol sekunder, teks di atas burgundy/rose |
| `color-primary-hover` **[Catatan]** | `#9B3842` | Dipakai di tombol "Lihat Semua Pesanan" (admin) dan teks keterangan kartu karya (mobile). Perlakukan sebagai varian burgundy yang lebih terang |

Warna status admin (chip di tabel pesanan, isi dengan opasitas 50%, border `#7E2F36`, teks putih):

| Status | Warna dasar | Hasil di atas putih |
|---|---|---|
| Perlu konfirmasi | `rgba(66, 98, 75, 0.5)` (hijau sage `#42624B`) | ≈ `#A0B0A5` |
| Menunggu bayar | `rgba(217, 79, 92, 0.5)` | ≈ `#ECA7AE` |
| Diproduksi | `rgba(126, 47, 54, 0.5)` | ≈ `#BE979A` |

Pasangan warna dan kontras (dihitung dengan rumus WCAG):

| Teks / latar | Rasio | Catatan |
|---|---|---|
| `#7E2F36` / `#FFFFFF` | 8,95 | Aman untuk semua ukuran |
| `#7E2F36` / `#FFE9E9` | 7,71 | Aman untuk semua ukuran |
| `#FFFFFF` / `#7E2F36` | 8,95 | Aman |
| `#9B3842` / `#FFFFFF` | 6,91 | Aman |
| `#D94F5C` / `#FFFFFF` | 4,02 | Hanya untuk teks besar (≥ 18,66px bold atau ≥ 24px). Tidak lolos AA untuk teks kecil |
| `#D94F5C` / `#FFE9E9` | 3,46 | Hanya untuk teks besar |
| Putih / chip status | 1,96 – 2,60 | **Tidak lolos.** Lihat bagian 9 |

### 2.2 Tipografi

| Peran | Font | Catatan |
|---|---|---|
| Display / judul | **Caveat Brush** (Regular) | Hero, judul section, nomor langkah, nama brand, sapaan admin |
| UI / isi | **Plus Jakarta Sans** (Regular 400, Medium 500, SemiBold 600, Bold 700, ExtraBold 800) | Semua teks lain |

Skala tipografi yang dipakai di desktop:

| Gaya | Font | Ukuran / line-height | Dipakai untuk |
|---|---|---|---|
| Display XL | Caveat Brush | 64 / 72 | Judul hero "Creamy Dreamy Cake" |
| Display L | Caveat Brush | 48 / 64 | "Mulai dari Harga"; sapaan admin (48 / 1,45) |
| Display M | Caveat Brush | 44 / 56 | "Cara Pesan" |
| Display S | Caveat Brush | 28 / 1,45 | Brand di sidebar admin |
| Display nomor | Caveat Brush | 40 / 40 | Nomor langkah 1–4 di lingkaran 80px |
| Lead | Plus Jakarta Sans Medium | 20 / 32 | Deskripsi hero; eyebrow hero memakai Bold 20 / 32 |
| Judul kartu | Plus Jakarta Sans SemiBold | 20 / 24 | Nama jenis kue (warna `#D94F5C`) |
| Harga | Plus Jakarta Sans ExtraBold | 20 / 20 | "Rp60.000" (warna `#7E2F36`) |
| Angka stat admin | Plus Jakarta Sans ExtraBold | 24 / 1,45 | Angka di kartu statistik |
| Judul panel admin | Plus Jakarta Sans Bold | 20 / 1,45 | "Tren pesanan", "Pesanan terbaru" |
| Body | Plus Jakarta Sans Regular | 14 / 20 | Teks umum, sel tabel, label kecil |
| Body Medium | Plus Jakarta Sans Medium | 15 / 24 | Catatan harga di bawah daftar |
| Tombol | Plus Jakarta Sans SemiBold | 14 / 20, letter-spacing 0,14px | Tombol landing page |
| Caption | Plus Jakarta Sans Regular | 12 / 1,45 | Label sumbu grafik, footer admin |
| Overline | Plus Jakarta Sans Bold | 11 / 1,45 | "ADMIN STUDIO" |

Mobile memakai skala yang lebih kecil: judul hero 50px, judul section 40px, body 14px, caption 12px, nama brand di header 20px.

Dekorasi teks: judul hero dan "Cara Pesan" memakai **garis bawah bergelombang** (`text-decoration: underline wavy`, tebal 2px, warna `#FFE9E9`).

### 2.3 Spacing

Tidak ada variabel Figma (`get_variable_defs` mengembalikan kosong), jadi nilai di bawah adalah nilai yang berulang di layout.

| Nilai | Pemakaian |
|---|---|
| 4 | Padding atas grup CTA |
| 8 | Gap kecil, padding kartu karya mobile |
| 10 | Padding sel tabel admin, padding ikon di kartu stat |
| 12 | Gap judul, padding opsi pilihan mobile |
| 14 | Padding kartu harga desktop |
| 16 | Gap antar kartu, padding panel |
| 24 | Padding horizontal tombol, gap kartu langkah (mobile 24) |
| 26 | Gap antar blok teks hero |
| 32 | Padding panel admin besar, padding vertikal footer mobile |
| 60 | Padding vertikal section "Cara Pesan" |
| 120 | Padding horizontal section desktop (konten selebar 1200 dalam kanvas 1440) |

### 2.4 Radius

| Nilai | Pemakaian |
|---|---|
| `9999px` (pill) | Semua tombol, pilihan radio, input pencarian/filter, chip status, lingkaran nomor, header mobile |
| `16px` | Kartu harga, kartu langkah, kartu stat, kartu karya, FAQ, chip persentase |
| `12px` | Gambar di kartu, input teks, panel di dalam panel admin, item navigasi admin, kartu harga mobile |
| `8px` | Batang grafik |
| `64px` (atas saja) | Sudut atas section "Cara Pesan" |

### 2.5 Border dan bayangan

- Border standar: `1px solid #7E2F36`. Dipakai di kartu putih, input, tombol sekunder, dan pilihan radio.
- Border kartu stat admin: `1px solid #D94F5C`.
- Bayangan hanya dipakai di header mobile: `0 4px 16px rgba(89, 64, 69, 0.10)` dengan `backdrop-filter: blur(12px)`.
- Desain ini datar (flat). Pemisah visual berasal dari warna dan border, bukan bayangan.

### 2.6 Ikon

- Landing page: panah segitiga solid (`bxs:right-arrow`, 23,6px lebar) untuk carousel dan kartu harga. Ikon sosial memakai Akar Icons (Instagram dan TikTok, 20px).
- Admin: set ikon outline 20×20 bernama `Ikon/<nama>` (dashboard, orders, image, bell, logout, user, search, filter, calendar, wallet, chef, package, checkCircle, cake, mapPin, pencil, dan lainnya, total 37 ikon). Beberapa ikon di dashboard memakai `fluent:clipboard-task-24-regular` dan `iconoven:reminder-bell`.
- Logo: ilustrasi kecil (34×42) di sebelah tulisan "Creamy Dreamy".

---

## 3. Elemen dekoratif

Ini ciri khas visual brand. Pertahankan saat implementasi.

| Elemen | Deskripsi | Node |
|---|---|---|
| **Foto hero bertepi gelombang** | Foto kue dipotong dengan tepi kiri bergelombang, diberi garis tepi burgundy tebal | `23:105` (Vector 1, 636×900) |
| **Gelombang atas section harga** | Latar rose `#D94F5C` dengan tepi atas bergelombang di atas latar blush | `41:64` (Vector 2, 1440×1037) |
| **Pita titik-titik** | Pita burgundy miring dengan lingkaran blush transparan, dipakai sebagai pemisah section | `43:379` ("Frame 35"), `34:405` |
| **Sudut atas membulat besar** | Section "Cara Pesan" burgundy dengan radius atas 64px | `55:1803` |
| **Garis bawah bergelombang** | Pada judul display | lihat 2.2 |

Di mobile, pemisah pita titik-titik muncul sebagai frame "Pita dekorasi" (390×100).

---

## 4. Layout dan responsif

| Konteks | Kanvas | Catatan |
|---|---|---|
| Desktop landing & alur pelanggan | **1440 px** | Konten utama 1200 px, margin 120 px |
| Admin desktop | **1440 px** | Sidebar 240 px + top bar 80 px + konten 1120 px (margin kiri 40 px dari sidebar) |
| Mobile (pelanggan dan admin) | **390 px** | Konten 350 px (padding 20), isian 318 px |
| Widget chat desktop | 360 × 780 | Mengambang |

Grid yang dipakai:

- Hero: dua kolom. Kiri teks (padding horizontal 120), kanan foto 636 px. Tinggi 878.
- Daftar harga: grid 3 kolom × 3 baris, kartu 361 px lebar, gap 16, ada panah carousel kiri-kanan (2 halaman: `Frame 91` dan `Frame 92`).
- Cara Pesan: 4 kartu sejajar (254 × 156), gap 16.
- Tabel admin: grid 6 kolom `2fr 1fr 2fr 3fr 3fr 1fr`.

**[Catatan]** Breakpoint tablet tidak ada di Figma. Pecah di antara 390 dan 1440 sesuai kebutuhan, misalnya satu kolom untuk kartu harga di bawah ±768 px.

---

## 5. Komponen

### 5.1 Tombol

| Varian | Spesifikasi |
|---|---|
| **Utama** | Latar `#7E2F36`, teks putih, pill, padding 12×24. Desktop: SemiBold 14, tracking 0,14. Mobile: Bold 14, padding 13×24 |
| **Sekunder** | Latar putih, border 1px `#7E2F36`, teks `#7E2F36`, pill, padding sama dengan utama |
| **Aksi admin** | Latar `#9B3842`, teks putih, ikon panah di kanan, pill, padding 12×24 (contoh "Lihat Semua Pesanan") |

Label yang dipakai: "Custom Kue Sekarang", "Lihat Karya Kami", "Lihat Semua Pesanan". Kartu desktop juga punya variasi dengan panah (`basil:arrow-right-solid`).

### 5.2 Kartu harga (jenis kue)

- Latar putih atau `#FFE9E9` selang-seling per kolom. Border 1px `#7E2F36`, radius 16, padding 14.
- Isi: foto 120×120 (radius 12), nama (SemiBold 20, `#D94F5C`), ukuran (Regular 14), label "Mulai dari" (Regular 14, `#D94F5C`), harga (ExtraBold 20, `#7E2F36`), panah segitiga di kanan.
- Mobile: foto 52×52, nama Bold 14, harga Bold 16, lebar 350, radius 12.

Daftar harga di desain (semua "Mulai dari"):

| Jenis | Ukuran | Harga |
|---|---|---|
| Bento | 10 cm | Rp60.000 |
| Boucake | 10–15 cm | Rp100.000 |
| BouCupcake | 7 pcs | Rp150.000 |
| Midi & Large | 15 cm | Rp160.000 |
| Cupcake | 6–9 pcs | Rp110.000 |
| Boucake + Cupcake | 10–15 cm | Rp140.000 |
| Whole & Large | 18–20 cm | Rp250.000 |
| Bento + Cupcake | 1 Bento + 2–5 Cupcake | Rp100.000 |
| 2 Tier Cake | 10–20 cm | Rp80.000 |

Beberapa nilai tampak janggal (misalnya 2 Tier Cake Rp80.000 lebih murah dari Midi). Lihat bagian 9.

### 5.3 Kartu langkah ("Cara Pesan")

Kartu putih 254×116 radius 16, teks Bold 20 `#7E2F36` rata tengah. Lingkaran nomor 80×80 `#D94F5C` di atas kartu (menimpa tepi), nomor Caveat Brush 40 putih. Empat langkah: Pilih Jenis Cake dan Ukuran → Kirim Desain Referensi → Tunggu Admin Konfirmasi Harga → Bayar dan Tunggu Kue Selesai.

### 5.4 Kartu karya (galeri)

- Mobile: lebar 169, putih, border `#7E2F36`, radius 16, padding 8. Foto persegi dengan border dan radius 12. Judul Bold 14 `#7E2F36` rata tengah. Keterangan Regular 12 `#9B3842` ("Midi 15 cm · 18 Des 2026").
- Desktop: 288×358, dipakai di carousel "Setiap Kue Punya Cerita" dan halaman "Galeri Karya" (breadcrumb, pencarian, filter "Urutkan" dan "Semua jenis kue", penghitung "120 dari 120 kue ditampilkan").

### 5.5 Form pemesanan

| Elemen | Spesifikasi |
|---|---|
| **Label** | Bold 14 `#7E2F36` |
| **Input teks** | Putih, border 1px `#7E2F36`, radius 12, padding 13×16, teks Regular 14 |
| **Pilihan radio (pill)** | Pill, border 1px `#7E2F36`, padding 12, radio 18px di kiri. Terpilih: latar `#FFE9E9`. Belum: latar putih |
| **Kartu jenis cake / ukuran** | Varian `Status=Terpilih` dan `Status=Biasa` (komponen `Kartu jenis cake`, `Pilihan ukuran (radio)`, `Opsi radio`) |
| **Unggah referensi** | Baris nama file, ukuran file, tautan "Ganti foto", tautan "Tambah referensi lain" |
| **Persetujuan** | Checkbox "Dengan mengirim, saya menyetujui syarat pemesanan." |

Struktur form: **1. Pilihan kuemu** (base sponge, rasa) → **2. Desain & personalisasi** (warna, referensi, catatan) → **3. Waktu & pengambilan** (metode penerimaan) → **Kontak pemesan** (nama lengkap, email untuk notifikasi).

Opsi base sponge: Vanilla, Chocolate. Opsi rasa (Cake Flavour): Cookies n Cream, Vanilla Chocolate, Blueberry Cream, Vanilla Cheese, Blueberry Cheese, Double Chocolate, Peachy Shortcake, Strawberry Shortcake, Mandarine Orange Cake.

### 5.6 Stepper tahap pesanan

Komponen "Tahap pemesanan · 6 langkah" dan "Perjalanan Pesananmu". Lingkaran 28 px berisi nomor Caveat Brush 16.

| Status | Lingkaran | Label |
|---|---|---|
| Selesai | Isi `#D94F5C`, nomor putih | Bold 14 `#7E2F36` |
| Aktif | Isi `#7E2F36`, nomor putih | Bold 14 `#7E2F36` |
| Nanti | Isi putih, border `#D94F5C`, nomor `#D94F5C` | Regular 14 `#D94F5C` |

Di desktop ada juga komponen "Penghubung langkah" (garis antar langkah) dan "Langkah pemesanan" (Status=Aktif / Belum) sebagai indikator di atas halaman.

### 5.7 Ringkasan harga dan konfirmasi

- Label **"ESTIMASI SEMENTARA"** (caps, kecil), nilai rentang "Rp180.000–Rp220.000", dan catatan "Pembayaran baru tersedia setelah harga dikonfirmasi admin".
- Setelah dikonfirmasi: **"TOTAL"** dengan nilai final (contoh Rp185.000), catatan "Harga sudah ditambah kesulitan desain, warna, dan dekorasi."
- Baris rincian: label Regular 12 di atas nilai Medium 14 (`Mobile/Baris Rincian`).

### 5.8 FAQ dan alasan

- **FAQ:** kartu putih radius 16, padding 14×16. Pertanyaan Bold 14 `#D94F5C`, jawaban Regular 12 `#D94F5C` (mobile). Desktop 820 px lebar, pertanyaan di atas, jawaban di bawah.
- **Alasan ("Kenapa Pilih Creamy Dreamy?"):** pill burgundy `#7E2F36`, padding 12, lingkaran nomor 48 px `#FFE9E9` berisi nomor Caveat Brush 24 `#7E2F36`, teks SemiBold 14 putih.

### 5.9 Header dan footer

- **Header mobile:** kapsul burgundy (pill) di dalam bar 390 px, berisi logo 32×39, "Creamy Dreamy Cake" (Caveat Brush 20 putih), dan ikon menu 24 px. Ada bayangan dan blur.
- **Header desktop:** frame "Frame 338" (1440×112) di atas tiap halaman. **[Catatan]** isinya belum diperiksa mendalam.
- **Footer** (latar `#D94F5C`, teks putih, padding 24×32 di mobile): tautan sosial (Instagram dan TikTok, `@creamydreamy`) di tombol bulat 40 px `#FFE9E9`, Jam Operasional (Senin–Sabtu 08.00–19.00, Minggu 09.00–17.00 WIB), Studio & Dapur (alamat, `hello@creamydreamycake.com`, `+62 812 3456 7890`), dan hak cipta "© 2026 Creamy Dreamy Cake Studio. Dibuat dengan penuh cinta & rasa manis."

### 5.10 Widget chat "Creamy AI"

360×780. Header (nama "Creamy AI", subjudul "Asisten kue custom · 24/7", tombol tutup ×), stempel waktu "Baru saja · Contoh percakapan", gelembung pelanggan, balasan Creamy dengan avatar, kartu rekomendasi kue (nama dan harga), kolom tulis ("Tulis pesanmu…"), dan disclaimer **"AI memberi estimasi, bukan harga final."** Versi mobile: layar penuh 390×844 dengan nama "Creemy".

### 5.11 Komponen admin

| Komponen | Spesifikasi |
|---|---|
| **Sidebar** | 240 px, latar `#7E2F36`. Brand "Creamy Dreamy" (Caveat Brush 28 putih) dan "ADMIN STUDIO" (Bold 11 `#FFE9E9`) |
| **Item navigasi** | 208×48, radius 12, ikon 20 + label Bold 14, jarak 12. Aktif: latar `#FFE9E9`, teks `#7E2F36`. Tidak aktif: teks putih. Menu: Dashboard, Pesanan, Galeri karya, Pengingat pelanggan |
| **Top bar** | 1200×80, latar `#D94F5C` |
| **Kartu stat** | Border `#D94F5C`, radius 16. Bagian atas burgundy (ikon + judul Bold 14 putih), bagian bawah putih (angka ExtraBold 24 `#7E2F36`, keterangan Regular 14 `#D94F5C`) |
| **Panel konten** | Latar burgundy, radius 16, padding 16. Isi: panel putih radius 12 dengan border `#7E2F36` |
| **Filter/Search** | Pill putih, border `#7E2F36`, padding 13×18, ikon panah bawah 20 px, lebar 250 |
| **Grafik batang** | Batang 8 radius, isi `#FFE9E9` + border `#D94F5C`; batang hari terakhir/terpilih diisi `#7E2F36`. Angka di atas Bold 12 `#D94F5C`, nama hari di bawah Regular 12 `#7E2F36` |
| **Grafik pai** | Tiga irisan: `#7E2F36`, `#D94F5C`, `#FFE9E9`. Legenda: nama Bold 16, jumlah Regular 14, chip persentase |
| **Chip persentase** | 30 px tinggi, radius 16, Bold 14. 48%: latar `#7E2F36` teks putih. 30%: latar `#D94F5C` teks putih. 22%: latar `#FFE9E9` teks `#7E2F36` |
| **Tabel pesanan** | Dalam panel putih, header huruf kapital Bold 14, sel rata tengah, ID pesanan Bold, kolom aksi berupa panah segitiga |
| **Chip status** | Pill, border `#7E2F36`, Bold 12 putih, padding 5–6×16 (lihat warna status di 2.1) |
| **Kartu pengingat** | Panel burgundy dengan ikon lonceng, isi putih: judul Bold 16, deskripsi Regular 14 |
| **Notice** | Banner informasi (694×88, 380×68, dan seterusnya) untuk catatan seperti "Publikasikan hanya foto yang sudah mendapat izin pelanggan." |
| **Footer admin** | Teks Regular 12 `#7E2F36`: "Creamy Dreamy Cake • Admin workspace" |

Layar admin: **Dashboard** (kartu stat: Pesanan Hari ini, Perlu disiapkan, Pembayaran masuk, Pelanggan kembali; tren pesanan 7 hari; Custom Favorit; Pesanan terbaru; Pengingat), **Pesanan** (stat per status: Semua, Perlu konfirmasi, Menunggu bayar, Diproduksi, Siap diambil; tabel dengan pencarian dan paginasi), **Detail pesanan** (invoice, konfirmasi harga dengan Harga dasar + Tambahan dekorasi = Total final, status produksi), **Portofolio karya** (unggah karya baru dengan visibilitas Terbit/Draf), **Pengingat pelanggan** (otomatisasi: kirim 7 hari sebelumnya, 09:00 WIB, via email dan aplikasi, pratinjau pesan, daftar momen mendatang).

---

## 6. Inventaris layar

### Desktop (1440 px)

| Layar | Frame | Node ID |
|---|---|---|
| Landing page | `LANDING PAGE` (1440×5530) | `10:2` |
| ↳ Hero | `Hero` | `34:401` |
| ↳ Karya kami | `Our creations` | `34:403` |
| ↳ Harga | `Cake menu` | `43:407` |
| ↳ Rasa | `Flavours` | `43:560` |
| ↳ Cara pesan | `How to order` | `55:1803` |
| ↳ Kenapa pilih kami | `Why choose us` | `56:1858` |
| ↳ FAQ | `Frame 120` | `102:4897` |
| ↳ Footer | `Footer` (komponen) | `117:5271` |
| Galeri Karya | `Pelanggan · Galeri Karya` | `96:471` |
| Detail Karya | `Detail Karya` | `117:5238` |
| Pilih jenis cake dan ukuran | `Pelanggan · Pilih jenis cake dan ukuran · daftar halaman 2` | `173:916` |
| Form pemesanan | `Pelanggan · Form pemesanan` | `96:479` |
| Konfirmasi harga | `Pelanggan · Konfirmasi harga` | `96:483` |
| Pembayaran | `Pelanggan · Pembayaran` | `96:487` |
| Lacak pesanan | `Pelanggan · Lacak pesanan` | `96:491` |
| Widget chat | `Creamy AI — compact chat widget` | `99:804` |
| Admin Dashboard | `Admin · Dashboard` | `96:503` |
| Admin Pesanan | `Admin · Pesanan` | `96:507` |
| Admin Detail pesanan | `Admin · Detail pesanan` | `96:511` |
| Admin Portofolio karya | `Admin · Portofolio karya` | `96:515` (ada versi kedua `438:3019`) |
| Admin Pengingat pelanggan | `Admin · Pengingat pelanggan` | `96:519` |

### Mobile (390 px)

Landing Page `359:1880`, Menu `359:2140`, Galeri Karya `359:2196`, Detail Karya `359:2257`, Pilih Jenis & Ukuran `359:2340`, Form Pemesanan `360:2162`, Konfirmasi Harga `360:2374`, Pembayaran `360:2511`, Lacak Pesanan `360:2666`, Chat Creemy `360:2816`, dan admin: Dashboard `399:2619`, Pesanan `399:2760`, Detail Pesanan `399:2883`, Portofolio `399:2986`, Pengingat Pelanggan `399:3059`, Menu `399:3165`.

### Pustaka komponen di file

- `Mobile · Komponen` (`359:1790`): Header, Footer, Tombol Utama/Sekunder, Kartu Karya, Kartu Harga, Pilihan Terpilih/Belum, Isian, Tahap Selesai/Aktif/Nanti, FAQ, Alasan, Baris Rincian.
- `Mobile Admin · Komponen` (`398:2618`): Header, Status (konfirmasi, bayar, produksi, terkirim, nanti), Statistik, Kartu Pesanan.
- `Admin · Komponen` (`193:1155`): ikon, tombol, chip, item navigasi, lencana ikon.

---

## 7. Alur pengguna

**Pelanggan**
1. Landing page → "Custom Kue Sekarang" atau "Lihat Karya Kami"
2. Pilih jenis cake dan ukuran (dengan daftar halaman)
3. Isi form pemesanan (rasa, desain, referensi, waktu & pengambilan, kontak)
4. Menunggu konfirmasi admin (status "Menunggu konfirmasi admin", estimasi sementara)
5. Konfirmasi harga final oleh admin
6. Pembayaran (metode pembayaran)
7. Lacak pesanan dengan ID Pesanan (tanpa login). Notifikasi kesiapan kue dikirim lewat email dan WhatsApp

**Admin**
Dashboard → Pesanan → Detail pesanan (konfirmasi harga, ubah status produksi setelah pembayaran terkonfirmasi) → Galeri karya (unggah karya yang sudah selesai, atur Terbit/Draf) → Pengingat pelanggan (otomatisasi pengingat momen spesial).

Header mobile memakai tahap pesanan **6 langkah**; stepper desktop "Tahap pemesanan" menampilkan label Langkah 1, 2, 3, 4, 7, 6 (urutan penomoran perlu dirapikan, lihat bagian 9).

---

## 8. Gaya bahasa dan konten

- Bahasa Indonesia, nada hangat dan santai. Sapaan ke pelanggan memakai **"kamu"** ("Bikin kue yang kamu banget", "Kamu tidak perlu login"), dengan beberapa teks memakai "anda" (perlu diseragamkan).
- Judul menarik dan puitis: "Rayakan Momen Spesial dengan", "Setiap Kue Punya Cerita", "Kue manis untuk setiap cerita", "Selangkah lagi menuju kue impianmu".
- Admin memakai sapaan tim: "Selamat pagi, tim Creamy!", "Jaga setiap momen spesial".
- Format harga: `Rp180.000` (titik sebagai pemisah ribuan), rentang dengan en dash: `Rp180.000–Rp220.000`.
- Format tanggal: `20 Desember 2026`. Waktu: `12.00 WIB` (titik, bukan titik dua), kecuali jadwal pengingat `09:00 WIB`.
- Ukuran: `15 cm`, `7 pcs`.
- Pemisah breadcrumb: `›`. Pemisah footer: `•`.

---

## 9. Temuan dan hal yang perlu dirapikan

Ini hasil pengamatan, bukan perubahan yang sudah saya lakukan di Figma.

**Aksesibilitas**
- `#D94F5C` di atas putih hanya 4,02:1 dan di atas `#FFE9E9` hanya 3,46:1. Teks kecil (nama kue 14px, "Mulai dari", jawaban FAQ 12px, label stat) tidak memenuhi WCAG AA (4,5:1). Pertimbangkan memakai `#9B3842` (6,91:1) untuk teks kecil, dan sisakan `#D94F5C` untuk teks besar dan elemen dekoratif.
- Chip status admin dengan teks putih di atas warna 50% hanya mencapai kontras 1,96–2,60:1. Gunakan latar solid yang lebih gelap, atau teks gelap di atas latar terang.
- Status hanya dibedakan lewat warna. Sertakan label teks (sudah ada) dan sebaiknya tambahkan ikon.

**Konsistensi desain**
- Frame `Admin · Komponen` (`193:1155`) memakai palet cokelat/krem dan font sans-serif lain, berbeda dari palet burgundy-rose yang dipakai di seluruh layar admin. Tampaknya sisa versi lama. Hindari memakainya sebagai acuan warna.
- Warna `#9B3842` muncul di dua tempat tanpa menjadi bagian palet resmi.
- Kartu harga: urutan harga tidak monoton (2 Tier Cake Rp80.000 dan Bento + Cupcake Rp100.000 lebih murah dari Midi & Large Rp160.000). Mohon cek apakah ini disengaja.
- Dua karya memiliki label "Valeu" (di dropdown "Valeu · Tanggal terbaru") yang tampak salah ketik dari "Value" atau "Urutkan".

**Konten**
- Nama asisten tertulis "Creamy AI" (desktop) dan "Creemy" (mobile). Seragamkan.
- ID Pesanan tidak seragam: `#C-12345`, `#CD-261201`, `C-12456`.
- Alamat studio masih placeholder ("Komplek Taman Cileunyi Blok bla bla bla No bla bla"). Label tautan WhatsApp di footer mobile memakai ikon TikTok.
- Stepper desktop menampilkan "Langkah 7" di antara 4 dan 6, padahal judulnya "6 langkah".
- Teks "anda" dan "kamu" bercampur ("lewat email dan WhatsApp anda" vs "kamu").
- Data contoh memakai tahun 2026 dan nama simulasi ("Naya (simulasi)"). Ganti dengan data nyata sebelum rilis.

**Belum diperiksa mendalam**
Bagian `Flavours`, `Why choose us`, `FAQ` di desktop, header desktop (`Frame 338`), serta layar Form, Konfirmasi harga, Pembayaran, dan Lacak pesanan versi desktop. Nilai token di atas diambil dari Hero, Cake menu, How to order, Admin Dashboard, dan komponen mobile; bagian lain mengikuti pola yang sama berdasarkan screenshot dan metadata, tetapi nilai pikselnya belum diverifikasi satu per satu.

---

## 10. Contoh token siap pakai

**[Catatan]** Nama variabel adalah usulan. Nilainya dari Figma.

```css
:root {
  /* Warna */
  --color-primary: #7e2f36;
  --color-primary-hover: #9b3842;
  --color-accent: #d94f5c;
  --color-surface: #ffe9e9;
  --color-white: #ffffff;

  /* Font */
  --font-display: "Caveat Brush", cursive;
  --font-body: "Plus Jakarta Sans", system-ui, sans-serif;

  /* Radius */
  --radius-pill: 9999px;
  --radius-lg: 16px;
  --radius-md: 12px;
  --radius-sm: 8px;
  --radius-section: 64px;

  /* Border & bayangan */
  --border-default: 1px solid var(--color-primary);
  --border-accent: 1px solid var(--color-accent);
  --shadow-header: 0 4px 16px rgba(89, 64, 69, 0.1);

  /* Spacing (nilai berulang) */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-section-x: 120px;
}

body {
  background: var(--color-surface);
  color: var(--color-primary);
  font-family: var(--font-body);
  font-size: 14px;
  line-height: 20px;
}

.display-title {
  font-family: var(--font-display);
  text-decoration: underline wavy var(--color-surface) 2px;
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--radius-pill);
  padding: 12px 24px;
  font-weight: 600;
  letter-spacing: 0.14px;
}

.btn-secondary {
  background: var(--color-white);
  color: var(--color-primary);
  border: var(--border-default);
  border-radius: var(--radius-pill);
  padding: 12px 24px;
  font-weight: 600;
  letter-spacing: 0.14px;
}
```
