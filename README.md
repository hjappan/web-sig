# PEMETAAN PERSEBARAN KLINIK DAN TENAGA KESEHATAN DI KABUPATEN PATI DENGAN SISTEM INFORMASI GEOGRAFIS

Pemetaan persebaran klinik dan tenaga kesehatan di Kabupaten Pati dengan Sistem Informasi Geografis.
WebGIS satu halaman (one-page) berbasis HTML5, CSS3, dan JavaScript Vanilla (ES6+),
dengan lima peta tematik hasil ekspor QGIS2web (Leaflet) — satu peta per kategori data.

> Studi kasus akademik. Bukan portal resmi pemerintah. Data bersifat deskriptif.

## Struktur folder

```
web qgis/
├── index.html          # Halaman utama (one-page, navigasi anchor)
├── peta/
│   ├── medis/          # Peta tematik tenaga medis (Leaflet)
│   ├── perawat/        # Peta tematik perawat
│   ├── bidan/          # Peta tematik bidan
│   ├── farmasi/        # Peta tematik tenaga farmasi
│   └── klinik/         # Peta tematik klinik (fasilitas)
├── css/
│   ├── style.css       # Token desain, dasar, hero, footer
│   ├── components.css  # Navbar, kartu, grafik, tabel, modal, form
│   └── responsive.css  # Breakpoint & menu mobile
├── js/
│   ├── data.js         # SATU-SATUNYA sumber data + konfigurasi (INFO, TEAM, email)
│   ├── navigation.js   # Menu, active-link, reveal, counter, tombol ke atas
│   ├── statistics.js   # KPI, korelasi, modal detail kecamatan
│   ├── export.js       # Ekspor CSV & cetak
│   ├── table.js        # Tabel: cari, filter, sort, pagination, modal
│   └── app.js          # Inisialisasi, grafik Chart.js, rekomendasi, kontak
└── assets/images/      # logo-pati.png, logo-bakti-husada.png (taruh di sini)
```

## Menjalankan proyek

1. Buka folder proyek di **VS Code**.
2. Klik kanan `index.html` → **Open with Live Server** (ekstensi Live Server).
3. Peta tematik (mis. `peta/medis/index.html`) dapat dibuka sendiri-sendiri,
   atau dipilih lewat dropdown di bagian **Peta** halaman utama.

Tanpa Live Server, buka `index.html` langsung di browser — sebagian besar fitur
tetap berjalan, tetapi beberapa perilaku (mis. iframe) lebih stabil lewat server lokal.

### Catatan Live Server

- Pastikan folder yang dibuka adalah folder proyek ini (bukan subfolder).
- Peta dimuat lewat `<iframe src="peta/<kategori>/index.html">`; pastikan `peta/`
  ikut tersaji oleh server agar layer dan legenda tidak 404.

## Data

Sumber: **tabel atribut QGIS layer batas kecamatan (21 fitur), edisi Juli 2026**.

- Urutan nilai per kecamatan: `medis, perawat, bidan, farmasi, klinik`.
- **Total tenaga = medis + perawat + bidan + farmasi.** Klinik adalah fasilitas
  dan **tidak** dijumlahkan ke total tenaga.
- **Margorejo** ditandai `perlu diperiksa kembali` (perawat = 325). Nilai asli
  dipertahankan dan tidak diubah; penanda muncul di tabel, modal, dan catatan.
- Tidak ada data historis, koordinat, luas wilayah, populasi, nama instansi, atau
  sumber resmi yang dikarang. Semua kartu, grafik, tabel, dan ranking membaca
  dataset yang sama dan dihitung otomatis.

### Mengubah data / konfigurasi

Semua angka dan konfigurasi ada di `js/data.js`:

| Bagian | Isi |
|---|---|
| `RAW` | Data 21 kecamatan (satu-satunya tempat mengubah angka) |
| `INFO` | Instansi, mata kuliah, email — kosongkan string untuk menyembunyikan |
| `TEAM` | Nama, peran, NPM, program studi anggota tim (saat ini 1 peneliti) |
| `CONTACT_EMAIL` | Alamat tujuan formulir kontak (mailto). Kosong = tombol menampilkan pemberitahuan |

## Peta tematik terpisah (peta/)

Lima peta tematik hasil ekspor **QGIS2web (Leaflet)** — satu peta per kategori:

| Folder | Klasifikasi |
|---|---|
| `peta/medis/` | Tenaga medis (rendah → sangat tinggi) |
| `peta/perawat/` | Perawat |
| `peta/bidan/` | Bidan |
| `peta/farmasi/` | Tenaga farmasi |
| `peta/klinik/` | Klinik (fasilitas) |

Halaman utama memuatnya lewat `<iframe>` dan menyediakan pemilih peta
(`map-select` di `js/app.js`); ganti pilihan → iframe memuat peta kategori
tersebut. Tombol "Buka layar penuh" membuka `peta/<kategori>/index.html`.

Isi tiap folder peta jangan diubah manual kecuali Anda tahu apa yang Anda
lakukan — file `data/*.js`, `legend/`, `css/`, dan `js/` saling bergantung.

### Cara mengintegrasikan ulang peta dari QGIS

1. Di QGIS, siapkan proyek dengan layer batas kecamatan (atribut: `WADMKC`,
   `Medis`, `perawat`, `bidan`, `farmasi`, `klinik`).
2. Menu **Web → qgis2web → Create a web map** (format Leaflet), ekspor
   per kategori tema (graduated pada kolom yang diinginkan).
3. Salin isi tiap folder hasil ekspor ke `peta/<kategori>/` (timpa).
4. Jalankan penggantian kecil pada `peta/<kategori>/index.html`: `http://` →
   `https://` untuk tile & Font Awesome, isi `<title>`, dan `lang="id"`
   seperti saat ini.

## Fitur halaman utama

- **Navbar** sticky dengan strip atas, menu aktif mengikuti scroll, hamburger
  mobile, tombol mode gelap/terang, dan CTA "Buka Peta".
- **Beranda**: dropdown kecamatan → modal detail, komposisi tenaga, kecamatan
  terbanyak.
- **Latar Belakang**: 4 counter animasi, 3 tujuan, 5 parameter.
- **Peta**: pemilih peta tematik (Medis, Perawat, Bidan, Farmasi, Klinik) yang
  memuat `peta/<kategori>/index.html` ke iframe; tombol "Buka layar penuh"
  dan Reset.
- **Analisis**: KPI otomatis, scatter klinik vs tenaga dengan korelasi Pearson
  (r), R², persamaan regresi, dan sensitivitas tanpa Pati; bar tenaga & klinik;
  doughnut komposisi; stacked per kecamatan; ranking horizontal; Top 5/Bottom 5
  dengan tab kategori; kartu "Tren Tahunan" (data historis belum tersedia).
- **Data**: tabel dengan pencarian, filter, sorting, pagination, ekspor CSV,
  cetak, dan modal detail vs rata-rata.
- **Metodologi**: 5 langkah bernomor.
- **Tim**: kartu profil peneliti dari konfigurasi `TEAM` — Affan Affandi,
 NPM 24670067, Program Studi Informatika, Universitas PGRI Semarang (UPGRIS).
- **Rekomendasi**: catatan otomatis dari data (tanpa klinik, konsentrasi,
  terendah, verifikasi) + baris Instansi/Mata Kuliah/Email dari `INFO`.
- **Kontak**: form validasi → mailto ke `CONTACT_EMAIL` (jika kosong, tampil
  pemberitahuan).
- **Footer**: identitas, navigasi, sumber data.

## Teknologi

- HTML5, CSS3, JavaScript Vanilla (ES6+)
- Chart.js 4 (CDN) untuk grafik
- Font Awesome 6 (CDN) untuk ikon
- Google Fonts: Plus Jakarta Sans
- Leaflet + QGIS2web (di `peta/`) untuk lima peta tematik
- Tanpa framework, tanpa Tailwind, tanpa backend

## Aksesibilitas & kualitas

- Semantic HTML, label, `aria-*`, fokus terlihat, skip-link.
- Empty state (tabel kosong) dan error state (Chart.js gagal dimuat / dataset
  tidak valid).
- Mode gelap/terang, `prefers-reduced-motion`, pola grafik untuk cetak/CVD.
- Tanpa error di console saat dijalankan lewat Live Server.

## Lisensi & kredit

- Data: tabel atribut QGIS layer batas kecamatan (edisi Juli 2026).
- Peta: ekspor QGIS2web (Leaflet) — atribusi qgis2web otomatis di peta.
- Proyek ini untuk keperluan akademik.
