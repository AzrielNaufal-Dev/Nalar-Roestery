# Nalar Roastery

**Storefront MVP specialty coffee berbasis React dan TypeScript untuk katalog kopi lokal, checkout WhatsApp, serta simulasi status pesanan berorientasi mobile.**

[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.3-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.5-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

**Tautan cepat:** [Live Demo](#live-demo) · [Fitur](#fitur-utama) · [Studi Kasus Teknis](#studi-kasus-teknis) · [Kolaborasi AI](#cara-berkolaborasi-dengan-ai-human-in-the-loop) · [Menjalankan Lokal](#menjalankan-secara-lokal)

## Pratinjau Visual

| Desktop 1440 × 900 | Mobile 390 × 844 |
|---|---|
| ![Nalar Roastery desktop](./docs/screenshots/desktop-beranda.png) | ![Nalar Roastery mobile](./docs/screenshots/mobile-beranda.png) |

---

## Live Demo

URL GitHub Pages yang dipersiapkan untuk repo ini:

**`https://azrielnaufal-dev.github.io/Nalar-Roestery/`**

> Status live belum diuji pada GitHub Pages aktif. URL di atas adalah pola deployment yang konsisten dengan remote dan base path proyek. Jika GitHub Pages belum diaktifkan atau nama repository berubah, perbarui URL dan `base` di `vite.config.ts` sebelum deploy.

---

## Latar Belakang & Tujuan

Mayoritas calon pengunjung Nalar Roastery diperkirakan berasal dari tautan bio Instagram pada perangkat mobile. Karena itu, proyek ini dirancang mobile-first dengan:

- keterbacaan katalog yang cepat;
- area sentuh yang nyaman;
- pilihan ukuran dan gilingan langsung di kartu produk;
- checkout tanpa registrasi melalui WhatsApp;
- feedback keranjang yang terlihat pada HP;
- pelacakan pesanan lokal yang jujur sebagai MVP.

Proyek ini dibangun **tanpa server dan database**. Riwayat pesanan disimpan di `localStorage` milik browser pengguna. Konfirmasi resmi, pembayaran, dan ongkir tetap dilakukan melalui WhatsApp. Karena itu, status pesanan bukan pelacakan lintas perangkat atau real-time tracking.

---

## Fitur Utama

### Katalog Kopi

- pencarian nama kopi, asal, dan tasting notes;
- filter roast level yang mengangkat produk relevan ke depan tanpa menyembunyikan produk lain;
- ukuran `200g`, `500g`, dan `1kg`;
- pilihan gilingan biji utuh, halus/espresso, dan sedang;
- feedback keranjang serta toast;
- floating cart bar pada tampilan mobile.

### Keranjang & Checkout 3 Tahap

1. **Keranjang**  
   Pilih semua, checkbox item, stepper quantity, hapus item, dan subtotal.

2. **Detail Pengiriman**  
   Nama penerima, nomor WhatsApp Indonesia, alamat lengkap, dan metode pengiriman dengan validasi inline.

3. **Ringkasan Pesanan**  
   Kode pesanan unik, copy kode, ringkasan WhatsApp, penyimpanan/upsert `localStorage`, serta tautan ke halaman status pesanan.

### Tentang Kami

- Filosofi Nalar;
- tiga nilai utama roastery;
- Jejak Asal Nusantara;
- kartu asal yang terhubung ke filter roast di Beranda;
- pemetaan Toraja Sapan dan label visual `Medium-Dark` ke kategori filter `Dark Roast`;
- strip lokasi, jadwal sangrai, dan Instagram.

### Status Pesanan

- pencarian kode pesanan;
- dukungan query `?code=...`;
- empty state;
- contoh pesanan `NLR-DEMO-01`;
- empat tahap timeline roastery;
- ringkasan item dan pengiriman;
- riwayat browser dibatasi 20 entri;
- pesan WhatsApp otomatis;
- Mode Demo yang dikontrol oleh `src/config/features.ts`.

### Animasi & Aksesibilitas

- Framer Motion dengan easing `Editorial Calm`;
- root dibungkus `MotionConfig reducedMotion="user"`;
- drawer support Escape, scroll lock, dan bottom sheet mobile;
- target sentuh minimum 44px pada beberapa kontrol penting;
- `tabular-nums` untuk harga dan kode pesanan;
- fallback clipboard untuk browser/WebView terbatas.

---

## Galeri Tampilan

### Desktop 1440 × 900

| Beranda | Checkout Drawer |
|---|---|
| ![Desktop Beranda](./docs/screenshots/desktop-beranda.png) | ![Desktop Checkout](./docs/screenshots/desktop-checkout.png) |

| Tentang Kami | Status Pesanan |
|---|---|
| ![Desktop Tentang](./docs/screenshots/desktop-tentang.png) | ![Desktop Status](./docs/screenshots/desktop-status-pesanan.png) |

### Mobile 390 × 844

| Beranda | Tentang Kami |
|---|---|
| ![Mobile Beranda](./docs/screenshots/mobile-beranda.png) | ![Mobile Tentang](./docs/screenshots/mobile-tentang.png) |

| Status Pesanan Aktif | Status Pesanan Kosong |
|---|---|
| ![Mobile Status Aktif](./docs/screenshots/mobile-status-pesanan.png) | ![Mobile Status Empty](./docs/screenshots/mobile-status-empty.png) |

---

## Tech Stack & Dependensi

### Dependencies

| Paket | Versi | Pemakaian |
|---|---:|---|
| `@tailwindcss/vite` | 4.3.5 | Integrasi Tailwind CSS v4 dengan Vite |
| `framer-motion` | 15.0.3 | Animasi entrance, timeline, drawer, hover, dan transisi |
| `lucide-react` | 1.94.0 | Ikon garis untuk navigasi, produk, checkout, dan status |
| `react` | 19.3.1 | Library UI utama |
| `react-dom` | 19.3.1 | Rendering aplikasi ke DOM |
| `react-router-dom` | 7.18.8 | Routing halaman dan query parameter |
| `tailwindcss` | 4.3.5 | Styling utility-first dan konfigurasi token tema |

### DevDependencies

| Paket | Versi | Pemakaian |
|---|---:|---|
| `@eslint/js` | 9.39.1 | Konfigurasi lint JavaScript |
| `@types/node` | 26.6.12 | Tipe Node.js untuk tooling |
| `@types/react` | 19.3.3 | Tipe React |
| `@types/react-dom` | 19.3.0 | Tipe React DOM |
| `@vitejs/devtools` | 0.9.2 | Devtools Vite |
| `@vitejs/devtools-rolldown` | 0.9.2 | Integrasi devtools dan rolldown |
| `@vitejs/devtools-vite` | 0.9.2 | Integrasi devtools Vite |
| `@vitejs/plugin-react` | 6.3.1 | JSX transform dan Fast Refresh |
| `eslint` | 9.39.1 | Pemeriksaan kualitas kode |
| `eslint-plugin-react-hooks` | 7.0.1 | Aturan React Hooks |
| `eslint-plugin-react-refresh` | 0.4.24 | Validasi Refresh React |
| `globals` | 16.5.0 | Daftar global lint |
| `typescript` | 6.0.3 | Pemeriksaan tipe dan compiler |
| `typescript-eslint` | 8.48.1 | Parser dan aturan lint TypeScript |
| `vite` | 8.4.3 | Development server dan production bundler |

Versi pada tabel mengikuti `package.json`. Beberapa versi transitive di `package-lock.json` dapat berbeda dari versi langsung.

> Tailwind CSS v4 dikonfigurasi melalui `@tailwindcss/vite` dan token tema utama didefinisikan di `src/index.css`.

---

## Struktur Proyek

```text
src/
├── App.tsx
├── main.tsx
├── index.css
├── assets/
│   ├── brand/
│   └── img/
├── components/
│   ├── about/
│   ├── catalog/
│   ├── checkout/
│   ├── layout/
│   ├── orders/
│   └── utils/
├── config/
│   ├── brand.ts
│   ├── features.ts
│   └── roast.ts
├── data/
│   └── coffees.json
├── hooks/
│   ├── useCopyFeedback.ts
│   ├── useDrawerScrollLock.ts
│   ├── useDrawerSheet.ts
│   ├── useOrderCode.ts
│   └── useSavedOrders.ts
├── layouts/
│   └── MainLayout.tsx
├── pages/
│   ├── Beranda.tsx
│   ├── Tentang.tsx
│   └── StatusPesanan.tsx
└── reducers/
    └── Reducer.ts
```

```text
docs/
└── screenshots/

public/
└── 404.html
```

## Keputusan Teknis Penting

### Single Source of Truth

- Identitas dan operasional brand: `src/config/brand.ts`
- Feature flag demo: `src/config/features.ts`
- Nama dan kategori roast: `src/config/roast.ts`
- Storage aman: `src/utils/storage.ts`
- WhatsApp URL dan formatter: `src/utils/whatsapp.ts`
- Pesanan lokal dan status: `src/components/utils/orders.ts`

### Catatan Harga Katalog

Harga varian tidak dihitung pada runtime. Nilai `200g`, `500g`, dan `1kg` ditulis manual di `src/data/coffees.json` dan dipakai langsung oleh kartu produk, keranjang, ringkasan pesanan, pesan WhatsApp, serta data demo.

Contoh:

- Flores Bajawa `500g`: `Rp 160.000`
- Toraja Sapan `500g`: `Rp 170.000`

Nilai ini bukan hasil perkalian runtime dan bukan bug jika tidak persis sama dengan perkalian gramasi.

### Routing & GitHub Pages

- React Router memakai `BrowserRouter`.
- `basename={import.meta.env.BASE_URL}` dipasang di `src/App.tsx`.
- Base Vite default adalah `/Nalar-Roestery/` di `vite.config.ts`.
- Unknown route diarahkan ke `/`.
- `public/404.html` dan pemulih URL di `index.html` mencegah refresh subpath menjadi 404 GitHub Pages.

---

## Studi Kasus Teknis

### 1. Refactor File Gemuk dan Pencegahan Regresi

**Masalah →** halaman status, halaman Tentang, dan drawer awalnya memiliki tanggung jawab terlalu banyak.

**Akar Penyebab →** state, UI, animasi, storage, dan integrasi Checkout berada dalam beberapa file panjang.

**Solusi →** lakukan audit read-only dahulu, lalu refactor bertahap. `StatusPesanan.tsx` dipisah ke `src/components/orders/` dan custom hook; `Tentang.tsx` dipisah ke `src/components/about/`; logika sheet dan scroll lock drawer diekstrak ke hooks.

### 2. Foto dan Judul Filosofi Nalar Tidak Muncul

**Masalah →** foto dan judul cerita bisa tetap tersembunyi saat masuk viewport.

**Akar Penyebab →** `whileInView` dipasang pada elemen yang sudah ter-clip atau digeser pada `overflow-hidden`, sehingga rasio interseksi observer tidak pernah terpicu secara normal.

**Solusi →** pemantauan visibilitas dipindahkan ke `useInView` pada wrapper cerita yang statis, lalu foto, judul, dan konten dipicu lewat `animate`, bukan observer pada elemen yang sudah terpotong.

### 3. Garis Vertikal Timeline Mobile Menembus Kartu

**Masalah →** satu garis absolut menembus kartu putih dan bablas melewati tahap terakhir.

**Akar Penyebab →** garis global tidak dikoordinasikan dengan kotak dan node setiap tahap.

**Solusi →** timeline mobile memakai kolom kiri untuk node dan segmen konektor per tahap, sedangkan kartu konten berada di kolom kanan. Segmen terakhir tidak dirender, dan progres segmen menggunakan `scaleY`.

### 4. Penyimpanan Pesanan Tanpa Duplikasi

**Masalah →** pesanan dapat tersimpan dua kali saat pengguna mengklik WhatsApp lalu menyelesaikan checkout.

**Akar Penyebab →** alur menyimpan pesanan dari dua aksi berbeda.

**Solusi →** satu `orderCode` stabil digunakan sepanjang ringkasan aktif, disimpan melalui upsert berdasarkan `orderCode`, dengan schema localStorage dinormalisasi dan protected by try/catch.

### 5. Mode Demo dan Double-Click

**Masalah →** simulasi tahap dapat melompati dua tahap saat diklik berulang cepat.

**Akar Penyebab →** tidak ada lock sinkron pada handler advance.

**Solusi →** `useSavedOrders` memberi lock/ref dan tombol advance dinonaktifkan sementara sekitar 300ms.

### 6. Kompatibilitas Mobile dan Instagram In-App Browser

**Masalah →** clipboard, viewport, target sentuh, dan tautan WhatsApp perlu konsisten pada WebView.

**Akar Penyebab →** browser native dan In-App Browser memiliki izin/ukuran viewport yang berbeda.

**Solusi →** fallback `execCommand("copy")`, satuan `dvh`, `safe-area-inset-bottom`, target sentuh 44px, dan tautan WhatsApp berbasis `<a target="_blank" rel="noopener noreferrer">`.

### 7. Deploy SPA GitHub Pages

**Masalah →** refresh langsung ke route SPA dapat menghasilkan 404.

**Akar Penyebab →** GitHub Pages tidak secara otomatis meneruskan route SPA ke `index.html`.

**Solusi →** base path disiapkan di Vite dan React Router, ditambah fallback `public/404.html` serta pemulih URL ringan di `index.html`.

---

## Cara Berkolaborasi dengan AI (Human-in-the-Loop)

Pengembangan dipisahkan menjadi siklus yang dapat diuji:

**Brief & mockup → fitur/UI → animasi → uji desktop/mobile → audit read-only → refactor → verifikasi**

### Pembagian Peran

| Peran Developer | Peran AI Assistant |
|---|---|
| Menetapkan tujuan bisnis dan pengalaman mobile | Membantu analisis opsi teknis dan UX |
| Memilih strategi pelacakan lokal vs WhatsApp | Merancang struktur komponen modular |
| Menentukan nama roast, harga, dan scope iterasi | Membantu menyusun kode, animasi, dan dokumentasi |
| Menguji browser/HP dan menemukan bug visual | Menjalankan audit read-only dan laporan edge case |
| Mengontrol implementasi per tahap | Membantu verifikasi statis dan bundle |

### Prinsip Kontrol Kualitas

- audit read-only dilakukan sebelum refactor besar;
- fitur dan animasi dipisahkan agar bug mudah diisolasi;
- perubahan divalidasi melalui `tsc`, lint, build, dan pengujian browser;
- asumsi yang belum terverifikasi ditandai sebelum dieksekusi;
- scope visual/logika tetap dikendalikan oleh developer.

---

## Menjalankan Secara Lokal

### Prasyarat

- Node.js
- npm

### Clone dan Jalankan

```bash
git clone https://github.com/AzrielNaufal-Dev/Nalar-Roestery.git
cd Nalar-Roestery
npm install
npm run dev
```

### Script

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan development server |
| `npm run build` | Jalankan TypeScript build dan production bundle |
| `npm run lint` | Menjalankan ESLint |
| `npm run preview` | Menampilkan hasil production build secara lokal |

### Konfigurasi Data Penting

- Nomor WhatsApp admin: `src/config/brand.ts`
- Lokasi dan jadwal sangrai: `src/config/brand.ts`
- Handle dan URL Instagram: `src/config/brand.ts`
- Mode Demo: `src/config/features.ts` → `ENABLE_DEMO_MODE`
- Nama dan pemetaan roast: `src/config/roast.ts`
- Base GitHub Pages: `vite.config.ts` → `/Nalar-Roestery/`

---

## Batasan MVP & Roadmap

### Batasan Saat Ini

- tidak ada backend/database;
- riwayat pesanan hanya tersimpan pada browser yang sama;
- status demo tidak sinkron lintas perangkat;
- ongkir dikonfirmasi melalui WhatsApp;
- beberapa aset foto masih berukuran besar;
- URL live GitHub Pages belum terverifikasi sebagai deployment aktif.

Ukuran aset penting saat build:

| Aset | Ukuran |
|---|---:|
| `logo_brand.png` | 1.352 MB |
| `banner.jpeg` | 874 KB |
| `editorial_tentang_kami.jpeg` | 751 KB |
| `banner_tentang_kami.jpeg` | 632 KB |

### Next Steps

- integrasi backend atau Supabase untuk pesanan lintas perangkat;
- pelacakan pengiriman resmi;
- cek ongkir otomatis;
- konversi foto dari JPEG/PNG ke WebP/AVIF;
- code splitting untuk mengurangi chunk utama;
- optimasi cache dan service worker;
- automation test untuk cart, checkout, dan status pesanan.

---

## Status Verifikasi

| Pemeriksaan | Status |
|---|---|
| `npx tsc --noEmit` | Lulus |
| `npm run lint` | Lulus |
| `npm run build` | Lulus |

Build menghasilkan peringatan bahwa chunk JavaScript utama berukuran sekitar 493 KB mentah/504.89 KB sebelum gzip dan melampaui threshold 500 KB. CSS sekitar 44.80 KB, sementara file JS sekitar 160.92 KB setelah gzip.

---

## Lisensi

Proyek ini menggunakan **MIT License**. Lihat [LICENSE](./LICENSE).

Copyright (c) 2026 Azriel Naufal Robie.

Pembuat: [Azriel Naufal-Dev](https://github.com/AzrielNaufal-Dev).
