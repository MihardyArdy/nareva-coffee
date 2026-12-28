# Nareva Coffee

Website satu halaman untuk konsep specialty coffee roastery dan coffee bar fiktif oleh Alurnova. [DESIGN-SPEC.md](DESIGN-SPEC.md) adalah acuan konten dan desain.

## Menjalankan secara lokal

Gunakan Node.js 22.23.4 atau lebih baru, npm, dan Google Chrome untuk QA browser.

```sh
npm ci
npm run dev
```

Untuk memeriksa build produksi dan melayani hasilnya di preview Workers Static Assets lokal, jalankan perintah berikut.

```sh
npm run check
npm run build
npm run preview:workers -- --ip 127.0.0.1 --port 4178
```

Buka [preview lokal](http://127.0.0.1:4178/). `dist/` berisi halaman statis, halaman 404 dan aset siap tayang. Preview Workers memakai konfigurasi routing dan header di `wrangler.jsonc` serta `public/_headers`.

## Aset

Sumber gambar ditelusuri melalui [manifest](src/data/image-manifest.json), yang mencatat format, dimensi, hash SHA-256, crop, titik fokus, ukuran dan byte tiap varian.

| Master | Format dan dimensi | Slot |
| --- | --- | --- |
| `01-hero-coffee-beans.png` | PNG, 1672 × 941 | Hero lebar, crop portrait, kartu sosial |
| `01-hero-espresso.png.png` | PNG, 1672 × 941 | Espresso menu 5:4 |
| `02-bean-macro.png` | PNG, 1122 × 1402 | Arsip master |
| `03-pourover-process.png` | PNG, 1536 × 1024 | Proses seduh |
| `05-menu-milk-coffee.png` | PNG, 1122 × 1402 | Milk coffee |
| `06-menu-manual-brew.png.jpeg` | JPEG, 1790 × 2240 | Manual brew |
| `07-roastery-packaging.png` | PNG, 1402 × 1122 | Arsip master |
| `08-coffee-bar-interior.png.jpeg` | JPEG, 2688 × 1512 | Panorama interior |
| `09-coffee-bar-lifestyle.png` | PNG, 1086 × 1448 | Arsip master |
| `assets-editorial/roastery-pouch-nareva.png` | PNG, 1402 × 1122 | Kemasan konsep Nareva |
| `assets-editorial/coffee-bar-sharing.png` | PNG, 1536 × 1024 | Adegan utama Coffee Bar |

`npm run images` menghasilkan AVIF dan WebP sRGB serta [kartu sosial 1200 × 630](public/social/nareva-coffee.jpg) dari master hero dan wordmark. Varian foto memakai URL berdasarkan konten. `npm run verify:images` memvalidasi inventaris, dimensi dan integritas. Berkas asli berada di luar direktori publik.

Wordmark path, lockup, monogram dan favicon ada di [public/brand](public/brand/). Font Latin [Bodoni Moda](https://github.com/google/fonts/tree/main/ofl/bodonimoda) dan [Manrope](https://github.com/google/fonts/tree/main/ofl/manrope) dilayani sendiri dengan salinan lisensi SIL OFL. WOFF2 berasal dari distribusi resmi Google Fonts.

Hero memakai subset WOFF2 dari kedua font yang sama. Subset ditempelkan di stylesheet hero agar tipografi critical tersedia saat stylesheet pertama diterapkan. Master font dan lisensinya ada di `public/fonts/`. Jika copy hero berubah, regenerasikan subset untuk semua karakter yang tampil, termasuk versi huruf kapital descriptor. Subset dibuat dengan FontTools dan mencakup dua baris headline, descriptor, subheadline, kedua CTA, serta keterangan demo.

## Kontak demonstrasi

Di mode demo, “Kontak” di header dan “Tanya & pesan” di hero menuju status kontak di `#pesan`. Setelah nomor resmi disetujui, salin `.env.example` ke `.env`, isi `NAREVA_WHATSAPP` dengan 8–15 digit internasional yang diawali digit bukan nol, lalu jalankan ulang build. Nomor valid akan tampil sebagai bagian dari URL `wa.me` pada hasil build. Pengunjung yang memilih biji kopi mendapatkan pesan awal sesuai konteks ketika JavaScript aktif.

## Mode publikasi dan SEO

| Mode | Aktivasi | Output crawler |
| --- | --- | --- |
| Development | `npm run dev` | Meta `noindex, follow`, tanpa sitemap |
| Staging | Default `npm run build` | Meta `noindex, follow` dan header Workers `X-Robots-Tag: noindex` |
| Production | `NAREVA_SITE_MODE=production` | Canonical, Open Graph, Twitter Card dan JSON-LD WebSite memakai `NAREVA_PRODUCTION_URL` apabila dikonfigurasi |

Build production tetap memakai `noindex` sampai `NAREVA_INDEXING_APPROVED=true` diberikan bersama origin HTTPS yang valid. Flag itu hanya untuk domain dan publikasi yang telah disetujui pengguna. Konfigurasi yang diizinkan menulis `sitemap.xml`, menambahkan referensi sitemap ke `robots.txt`, dan mengizinkan indexing pada halaman root. Halaman 404 tetap memuat meta `noindex`. Setelan dapat berasal dari lingkungan build atau `.env`. `.env.production` dibaca setelah mode production dipilih. Deployment menunggu target Cloudflare dan domain yang disetujui.

Target production yang disetujui adalah [nareva.alurnova.biz.id](https://nareva.alurnova.biz.id/), melalui environment `production` di Wrangler. Build production memakai `dist-production/` agar output staging di `dist/` tetap terpisah. Jalankan langkah berikut di PowerShell dengan akun Cloudflare yang dapat mengelola zone `alurnova.biz.id`.

```powershell
$env:NAREVA_SITE_MODE = 'production'
$env:NAREVA_PRODUCTION_URL = 'https://nareva.alurnova.biz.id'
$env:NAREVA_INDEXING_APPROVED = 'true'
$env:NAREVA_WHATSAPP = Read-Host 'Nomor WhatsApp resmi dalam format internasional tanpa tanda +'
npm run build -- --outDir dist-production
npx wrangler deploy --env production
```

## Scroll dan motion

Refactor mengadaptasi Lenis dan GSAP Ticker dari Veyra Studio. Di desktop dengan pointer halus, Lenis memakai `lerp: 0.08`, `smoothWheel: true`, dan `syncTouch: false`. Ticker menjalankan Lenis saat scroll sedang dianimasikan dan ScrollTrigger mengikuti pembaruan Lenis. Anchor desktop memakai durasi 1,1 detik, membaca offset sticky header dari CSS, mengatur fokus, serta mempertahankan hash dan Back/Forward. Touch, keyboard scroll, dan jalur tanpa JavaScript memakai perilaku browser. Reduced motion mematikan pengayaan scroll dan motion.

Hero full-bleed memakai reveal CSS per baris selama 0,86 detik dan zoom-out 1,1→1 selama 3,1 detik. CSS menjalankan intro tanpa menunggu modul GSAP. Jika first contentful paint terlambat terhadap awal intro, judul langsung tampil utuh. Parallax desktop bergerak pada lapisan picture di dalam frame. Navbar beralih ke espresso solid setelah 32 px. Pascahero, GSAP ScrollTrigger menjalankan reveal judul Filosofi dan Pilihan Kopi serta transisi foto Roastery dan Coffee Bar. Lenis aktif mulai 768 px pada perangkat dengan pointer halus. [Commit referensi Veyra Studio](https://github.com/MihardyArdy/veyra-studio/tree/e14298e2a3b3013c9f654b5566cff9792b39780d).

## Verifikasi

```sh
npm test
npm run test:scroll
npm run test:performance
```

Playwright memakai build staging dari `dist/` dan menjalankan preview lokal jika diperlukan. Pengujian kontak dan mode indexable membangun fixture terisolasi. Lighthouse dan trace Chrome memakai halaman root preview Workers yang aktif. `NAREVA_REFERENCE_URL` dan `NAREVA_BASELINE_URL` dapat menyertakan Veyra live dan build sebelumnya dalam trace. Gunakan `NAREVA_PERFORMANCE_DIR` dan `NAREVA_TRACE_DIR` untuk mengatur direktori hasil.

### Hasil QA lokal versi 1.3

Type check, build statis, dan 16 tes Playwright lulus, termasuk axe, 15 lebar viewport, zoom 200%, reduced motion, pemilih Ritual tanpa JavaScript, dan fokus tujuan. Pada 390 px, Pilihan Kopi setinggi 1.004 px dan tiga kategori bisa dipindai tanpa membuka pemilih. Kesembilan hash master original, varian hero, dan kartu sosial cocok dengan baseline.

| Metrik lokal | Mobile | Desktop |
| --- | ---: | ---: |
| Lighthouse Performance, median tiga run | 100 | 100 |
| Lighthouse Accessibility dan Best Practices | 100 | 100 |
| Lighthouse SEO staging dengan `noindex` | 66 | 66 |
| LCP median | 0,88 dtk | 0,31 dtk |
| CLS | 0 | 0 |
| Transfer foto setelah scroll, DPR 2 | 113.953 B | 284.775 B |

Tiga skor Performance mobile adalah 93, 100, dan 100. Trace Chrome merekam satu dropped frame pada desktop dan nol pada touch simulasi, tanpa long task ≥50 ms atau layout dengan stack JavaScript di kedua skenario scroll. Uji touch dan replay delta trackpad memakai Chrome, sementara perangkat fisik dan audio pembaca layar belum diuji pada revisi ini.

[Desktop](qa/uiux-screenshots/page-1440.png) · [Tablet](qa/uiux-screenshots/page-820.png) · [Mobile](qa/uiux-screenshots/page-390.png) · [Lighthouse](qa/uiux-performance/summary.json) · [Trace scroll](qa/uiux-scroll-traces/summary.json)

### Hasil QA lokal versi 1.2

Type check dan build lulus. Enam belas tes Playwright mencakup 15 lebar antara 320 dan 1920 px, landscape pendek, zoom 200%, fokus keyboard, touch, reduced motion, JavaScript nonaktif, riwayat anchor, dan kegagalan modul motion. Axe tidak menemukan pelanggaran pada desktop, mobile, atau menu terbuka. Uji audio manual dengan pembaca layar belum terverifikasi.

Build memuat 98 varian AVIF/WebP untuk sembilan slot. Hash delapan master lama cocok dengan audit awal. Hash PNG hero baru cocok dengan lampiran. Foto Espresso tetap mengikuti master sebelumnya.

| Metrik lokal | Mobile | Desktop |
| --- | ---: | ---: |
| Lighthouse Performance | 100 | 100 |
| Lighthouse Accessibility | 100 | 100 |
| Lighthouse Best Practices | 100 | 100 |
| Lighthouse SEO staging | 66 | 66 |
| LCP | 0,84 dtk | 0,28 dtk |
| CLS | 0 | 0 |
| TBT | 4 ms | 0 ms |
| Hero AVIF | 12.175 B | 28.812 B |
| Transfer awal | 209.324 B | 281.891 B |
| Transfer awal selain gambar | 129.276 B | 139.136 B |
| Transfer foto setelah scroll | 220.916 B | 486.847 B |

Skor staging adalah median tiga pengukuran per profil dengan Chrome Headless 159 pada Windows dan Lighthouse 13.9.1. Mobile memakai 412 × 823, DPR 1,75, RTT simulasi 150 ms, throughput 1.638 kbps dan CPU 4× lebih lambat. Desktop memakai 1440 × 900, DPR 1, RTT simulasi 40 ms dan throughput 10.240 kbps. Transfer diukur terpisah pada DPR 2, termasuk jaringan mobile 3G simulasi. Hero masing-masing profil memakai satu request dari preload AVIF. Skor SEO staging mencerminkan `noindex` yang disengaja.

### Trace render

Satu input wheel mencapai 95% perpindahan dalam 617 ms di Nareva dan Veyra. Replay delta trackpad mencapai titik yang sama dalam 933 ms di Nareva dan 1.233 ms di Veyra. Interval frame aktif maksimum 16,8 ms pada sampel Nareva. Replay memakai input Chrome DevTools, termasuk rangkaian delta kecil untuk trackpad dan gesture touch native. Perangkat fisik terpisah belum diuji.

Trace desktop mencatat 41 event layout (8,35 ms), 109 event paint (66,93 ms), dan 290 commit (45,80 ms). Trace touch mencatat 10 event layout (3,15 ms), 61 event paint (26,92 ms), dan 96 commit (21,99 ms). Pada dua skenario tersebut Chrome merekam nol dropped frame, nol long task ≥50 ms, dan nol event layout dengan stack JavaScript. Trace desktop Nareva juga mencakup perjalanan anchor. Jumlah event keseluruhan tidak dibandingkan langsung dengan sesi Veyra.

[Hero desktop](qa/screenshots/hero-1440.png) · [Hero tablet](qa/screenshots/hero-820.png) · [Hero mobile](qa/screenshots/hero-390.png) · [Ringkasan Lighthouse](qa/performance/summary.json) · [Ringkasan trace](qa/hero-scroll-traces/summary.json)

Rujukan implementasi ada di [dokumentasi konfigurasi Astro](https://docs.astro.build/en/reference/configuration-reference/), [panduan Tailwind untuk Astro](https://tailwindcss.com/docs/installation/framework-guides/astro), [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/), dan [routing Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/).
