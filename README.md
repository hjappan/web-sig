# SIG KESEHATAN KABUPATEN PATI

Sistem Informasi Geografis Persebaran Fasilitas dan Tenaga Kesehatan Kabupaten Pati.
WebGIS satu halaman (one-page) berbasis HTML5, CSS3, dan JavaScript Vanilla (ES6+),
dengan peta interaktif hasil ekspor QGIS2web (OpenLayers).

> Studi kasus akademik. Bukan portal resmi pemerintah. Data bersifat deskriptif.

## Struktur folder

```
web qgis/
├── index.html          # Halaman utama (one-page, navigasi anchor)
├── peta/
│   ├── index.html      # Peta interaktif (ekspor QGIS2web / OpenLayers)
│   ├── layers/         # Data GeoJSON + definisi layer
│   ├── styles/         # Style & legenda per layer
│   └── resources/      # Pustaka OpenLayers, qgis2web, kontrol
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
3. Buka `peta/index.html` dengan cara yang sama untuk peta layar penuh.

Tanpa Live Server, buka `index.html` langsung di browser — sebagian besar fitur
tetap berjalan, tetapi beberapa perilaku (mis. iframe) lebih stabil lewat server lokal.

### Catatan Live Server

- Pastikan folder yang dibuka adalah folder proyek ini (bukan subfolder).
- Peta dimuat lewat `<iframe src="peta/index.html">`; pastikan `peta/` ikut
  tersaji oleh server agar layer dan legenda tidak 404.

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

## Peta interaktif (peta/index.html)

Peta adalah hasil ekspor **QGIS2web** (OpenLayers) dari layer batas kecamatan.
Isi `peta/` jangan diubah manual kecuali Anda tahu apa yang Anda lakukan —
file `layers/*.js`, `styles/*.js`, dan `resources/` saling bergantung.

### Cara mengintegrasikan ulang peta dari QGIS

1. Di QGIS, siapkan proyek dengan layer batas kecamatan (atribut: `WADMKC`,
   `Medis`, `perawat`, `bidan`, `farmasi`, `klinik`).
2. Menu **Web → qgis2web → Create a web map**.
3. Atur preferensi (tampilkan popup semua field, aktifkan layer switcher,
   pencarian, dan geolokasi sesuai kebutuhan), lalu **Export**.
4. Salin isi folder hasil ekspor ke `peta/` (timpa `index.html`, `layers/`,
   `styles/`, `resources/`).
5. Pastikan `peta/index.html` tetap memuat `resources/`, `layers/`, dan
   `styles/` dengan path relatif seperti saat ini.

### Jika ingin memakai Leaflet

1. Ganti isi `peta/index.html` dengan halaman Leaflet (CDN `leaflet.js` +
   `leaflet.css`).
2. Konversi layer batas kecamatan ke GeoJSON (QGIS: kanan layer → Export →
   Save Features As… → GeoJSON).
3. Muat GeoJSON dengan `L.geoJSON(...)` dan beri style choropleth per kolom
   (mis. `klinik`) dengan `style: (feature) => ({ fillColor: ... })`.
4. Tambahkan `L.control.layers` untuk layer medis/perawat/bidan/farmasi/klinik,
   popup berisi atribut, dan `L.control.scale`.
5. Halaman utama tetap memuatnya lewat `<iframe src="peta/index.html">`.

## Fitur halaman utama

- **Navbar** sticky dengan strip atas, menu aktif mengikuti scroll, hamburger
  mobile, tombol mode gelap/terang, dan CTA "Buka Peta".
- **Beranda**: dropdown kecamatan → modal detail, komposisi tenaga, kecamatan
  terbanyak.
- **Latar Belakang**: 4 counter animasi, 3 tujuan, 5 parameter.
- **Peta**: iframe ke `peta/index.html` + filter yang terhubung: pilih
  kecamatan untuk memperbesar wilayahnya di peta, pilih fasilitas/tenaga
  untuk menampilkan layer terkait, Reset mengembalikan tampilan penuh
  (komunikasi via `postMessage` ke iframe).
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
- OpenLayers + QGIS2web (di `peta/`) untuk peta
- Tanpa framework, tanpa Tailwind, tanpa backend

## Aksesibilitas & kualitas

- Semantic HTML, label, `aria-*`, fokus terlihat, skip-link.
- Empty state (tabel kosong) dan error state (Chart.js gagal dimuat / dataset
  tidak valid).
- Mode gelap/terang, `prefers-reduced-motion`, pola grafik untuk cetak/CVD.
- Tanpa error di console saat dijalankan lewat Live Server.

## Lisensi & kredit

- Data: tabel atribut QGIS layer batas kecamatan (edisi Juli 2026).
- Peta: ekspor QGIS2web (OpenLayers) — atribusi qgis2web otomatis di peta.
- Proyek ini untuk keperluan akademik.
