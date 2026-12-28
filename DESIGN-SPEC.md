# NAREVA COFFEE — DESIGN SPECIFICATION

**Project:** Premium one-page specialty coffee concept website  
**Creative direction:** Alurnova  
**Version:** 1.3 — Cinematic Artisan Editorial  
**Status:** Implementasi UI/UX lokal  
**Bahasa website:** Indonesia (istilah specialty coffee yang lazim dapat digunakan dalam bahasa Inggris)  
**Platform target:** Astro static site + TypeScript + Tailwind CSS + GSAP/ScrollTrigger + Lenis; Cloudflare Workers Static Assets

> Dokumen ini adalah sumber utama strategi, desain, konten, aset, motion dan implementasi. Nareva Coffee adalah brand fiktif untuk demonstrasi portofolio Alurnova. Seluruh produk, kemasan, ruang, dan pengalaman yang digambarkan merupakan konsep, bukan katalog, lokasi, atau penawaran usaha yang benar-benar beroperasi.

---

## Handoff: keputusan final yang mengikat

Gunakan [Blueprint UI/UX v3](CREATIVE-REDESIGN-BLUEPRINT.md) untuk komposisi pascahero, perilaku CTA, grid, ukuran foto, dan motion versi 1.3. Rincian desain pascahero di bagian 2–4 dan 8–10 di bawah mendokumentasikan versi 1.2. Ketentuan identitas, hero, fondasi teknis, aksesibilitas, dan persetujuan publikasi pada spesifikasi ini tetap berlaku.

Implementasi memuat tujuh section dan delapan slot foto. Satu foto proses menjadi fokus Filosofi. Pilihan Kopi memakai satu bentang Espresso dan dua detail ringkas. Roastery memakai pouch bermerek di permukaan espresso. Coffee Bar mengutamakan adegan manusia dan memakai panorama sebagai konteks. Ritual memakai tiga disclosure native yang menuju kategori. Penutup menempatkan status kontak demo sebagai teks.

Kesembilan master di `assets-original/` dipertahankan byte-for-byte. Hero memakai master biji kopi dengan crop responsif yang sama. Espresso memakai crop 5:4 dari master espresso sebelumnya. Dua master konsep ditambahkan di direktori terpisah dan tampil sebagai turunan AVIF/WebP. Nama master, crop, dimensi, alt text, fingerprint, dan varian aktual tercatat di [manifest gambar](src/data/image-manifest.json).

### Master editorial v1.3

| Aset | Ukuran | Arah produksi |
| --- | --- | --- |
| [Pouch Nareva](assets-editorial/roastery-pouch-nareva.png) | 1402 × 1122 | ImageGen bawaan memakai raster wordmark asli sebagai referensi. Foto editorial 5:4, satu pouch matte espresso, kertas label oat bertuliskan “nareva” dan “Biji kopi sangrai”, kayu gelap, serta cahaya hangat dari kiri. |
| [Adegan Coffee Bar](assets-editorial/coffee-bar-sharing.png) | 1536 × 1024 | ImageGen bawaan. Foto dokumenter 3:2 tentang dua teman yang menggeser satu cangkir di meja kayu dekat jendela. Cahaya sore dari kiri, gestur dan cangkir dalam area aman, serta latar coffee bar abstrak tanpa signage. |

<details>
<summary>Prompt ImageGen</summary>

**Pouch Nareva**

```text
Use case: product-mockup. Website editorial photograph for a fictional Indonesian specialty coffee concept. The supplied image is the exact existing Nareva wordmark reference for the pouch label; preserve the lowercase shape, custom serif letterforms and dark lettering, not a redesign. Create a photorealistic standalone 5:4 landscape composition. One medium-size upright matte espresso-black paper coffee pouch on dark walnut, seen straight from tabletop height at a slight three-quarter angle so the broad front reads almost straight. Place center x54% with full sealed top, base and its contact shadow in frame, sufficient breathing space to all sides, and pouch height roughly 79% of the photo. A single uncoated oat paper label just over half the width of the pouch face, large exact 'nareva' wordmark, and the small legible line 'Biji kopi sangrai' below. No other text, no fake origin, no weight or badges. Near-black espresso backdrop matching #1c1916 on all outer edges, with subtle ambient warm walnut behind the product. Authentic narrow warm studio light from the left grazes paper seams and gives the label natural soft highlights. Exquisitely real folds and dry paper, quiet intentional framing, independent editorial coffee photography, organic natural grain and dark but distinct silhouette. One package only, at most a few beans lying on the table. Avoid generic beige catalog backdrops, sharp glare, collage, text beyond the actual label, watermark or graphics.
```

**Adegan Coffee Bar**

```text
Use case: photorealistic-natural. Generate a landscape 3:2 documentary editorial coffee photograph for the fictional Nareva Coffee Bar. At seated eye level, medium wide, candid unposed moment at a warm independent contemporary Indonesian coffee bar. Two adult Indonesian friends seated across the corner of a dark solid walnut table near a tall window on frame left. The person at frame left in light natural linen gently slides a dark stoneware saucer carrying one small coffee cup toward their friend on the right in muted olive cotton. The friend's attention and eyes on the saucer, a small spontaneous smile, no camera awareness. One hand slides from left, friend's resting forearm on right, realistic separated fingers and stable cup. Keep the gesture, both present people and one shared cup naturally within the central 65% of the frame, tabletop in lower 38%, hair and hands safely within crop. Diffuse afternoon side light from left, underexposed espresso shadows, deep warm browns, linen neutrals, real skin texture, lively but restrained environment, lightly textured film, purposeful (not excessive) bokeh. A softly visible wooden architecturally credible coffee bar and window in the background. Palette rich and mixed, no beige wash, no staged commercial posing, no repeated or extra people, no typography, no signage, no text, no watermarks.
```

</details>

Intro hero memakai animasi CSS. Dua baris judul tampil bergantian, lalu subheadline dan CTA menyusul. ScrollTrigger menampilkan reveal bertopeng pada judul Filosofi dan Pilihan Kopi, serta gerak foto pada Roastery dan Coffee Bar. Konten pascahero tersedia sejak HTML dimuat. Saat reduced motion aktif, seluruh teks langsung tampil di posisi akhir. Ritual dapat digunakan dengan touch, keyboard, dan tanpa JavaScript.

Pertahankan identitas SVG, design tokens dan struktur semantik. Optimalkan turunan foto di luar direktori master. Verifikasi crop, kontras, viewport, interaksi progresif, dan build lokal. Publikasi memerlukan instruksi tersendiri.

**Catatan nama proyek:** brand yang tampil adalah **Nareva Coffee**, bukan ejaan nama folder yang mungkin berbeda pada komputer pengguna. Gunakan root folder yang sedang dibuka oleh Codex, jangan memindahkan/mengganti namanya tanpa instruksi.

---

## 0. Executive creative direction

### Konsep terpilih — **The Quiet Ritual**

Nareva memposisikan kopi sebagai ritual kecil yang mengubah kualitas suatu momen. Identitasnya dibangun melalui ketenangan yang terukur, detail proses, dan kehangatan material, bukan melalui ornamen mewah atau narasi kemewahan yang berlebihan. Pengunjung seolah membuka sebuah jurnal editorial kopi kontemporer: melihat cangkir, mendekat pada tekstur, memahami pilihan minum, lalu memasuki atmosfer coffee bar.

**Tagline:** “Seduh. Rasakan. Nikmati jeda.”

**Big idea:** Sebuah jeda yang sengaja dinikmati.

**Sistem visual:** espresso black + oat ivory + restrained copper; serif editorial bersanding dengan sans-serif utilitarian; framing asimetris; fotografi terarah; ritme ruang kosong yang disengaja.

**Keputusan utama:**

- Satu halaman, tepat tujuh section; bukan toko daring ataupun katalog besar.
- Hero sinematik full-bleed menempatkan headline terpusat di ruang gelap foto biji kopi. Biji yang melayang dan hamparan foreground membingkai tipografi.
- Pilihan produk dibingkai sebagai tiga cara menikmati kopi, diikuti roasted beans sebagai fokus tersendiri.
- Urutan CTA hero adalah **Jelajahi kopi** lalu **Tanya & pesan**. Header dan penutup mempertahankan jalur kontak WhatsApp.
- Tidak menggunakan testimoni, angka keberhasilan, harga, klaim penghargaan, asal biji spesifik, atau riwayat usaha yang tidak dapat diverifikasi.
- Informasi demonstrasi terlihat sejak layar pertama, pada bagian produk, dan di footer.
- Sembilan master pilihan pengguna mengisi sembilan slot foto, meliputi hero, dua filosofi, tiga kategori, satu kemasan, dan dua pengalaman.
- Tampilan premium berasal dari kualitas fotografi, tipografi, komposisi dan detail interaksi, bukan banyaknya fitur.

**Sasaran UX:** Pengunjung mengerti apa yang ditawarkan dalam beberapa detik, menemukan ritual kopi yang relevan, dan mengetahui cara menghubungi brand tanpa harus membuka halaman lain. Pada versi demo dengan nomor belum tersedia, pengunjung diberi status jelas, bukan diarahkan ke nomor fiktif.

---

## 1. Target pelanggan: kebutuhan dan psikologi

Segmentasi berikut merupakan hipotesis desain, bukan hasil survei atau data pelanggan Nareva.

| Segmen | Kebutuhan | Pemicu ketertarikan | Hambatan | Respons desain |
|---|---|---|---|---|
| Coffee enthusiast | Eksplorasi rasa dan metode seduh | Detail biji, crema, pour-over, pilihan seduhan | Narasi terlalu umum; klaim kualitas tanpa konteks | Fotografi macro, penjelasan pendek tiap kategori, CTA tanya preferensi |
| Profesional muda | Momen istirahat yang berkualitas dan mudah dipesan | Visual produk yang menarik, proses sederhana | Tidak punya waktu membaca katalog panjang | Hero jelas, kategori ringkas, CTA konsisten |
| Komunitas kreatif | Ruang inspiratif, suasana yang mendukung percakapan | Interior dan detail material yang khas | Foto visual tidak mewakili atmosfer | Fotografi ruang yang realistis, storytelling manusiawi |
| Konsumen design-conscious | Pengalaman yang terasa refined namun tidak eksklusif | Kemasan, proporsi, estetika, material dan konsistensi | Brand terkesan pretensius atau mahal tanpa alasan | Bahasa hangat, tekstur nyata, desain disiplin tanpa klaim harga |

**Jobs to be done:** menemukan kopi yang cocok dengan suasana hari; mengeksplorasi seduhan atau biji untuk di rumah; memahami karakter pengalaman coffee bar; memulai percakapan pemesanan tanpa proses rumit.

**Perjalanan emosional:** penasaran → mengenali kategori → membayangkan ritualnya sendiri → merasa cukup yakin untuk bertanya. Jangan menambahkan langkah registrasi, popup promosi, atau checkout semu.

**Principle:** visual memberi bukti niat desain; copy memberi kejelasan. Fotografi konsep tidak boleh diperlakukan sebagai bukti operasional bisnis.

## 2. Positioning & conversion strategy

**Positioning statement:** Untuk penikmat kopi yang menghargai cita rasa sekaligus momen menikmatinya, Nareva Coffee adalah konsep specialty coffee roastery & coffee bar yang mempertemukan eksplorasi seduhan dengan ritual sehari-hari yang hangat dan terukur.

| Pilar | Implikasi |
|---|---|
| Crafted, not complicated | Menjelaskan espresso dan manual brew tanpa jargon yang mengintimidasi |
| Material honesty | Menampilkan biji, cairan, keramik, kayu, dan stainless steel secara realistis |
| Everyday refinement | Premium yang terasa mudah didekati; tidak menggunakan simbol status atau kemewahan berlebihan |
| Quiet hospitality | Nada ramah, ajakan yang tidak mendesak, desain yang menyediakan ruang bernapas |

**Diferensiasi kreatif:** proses dan pilihan ritual menjadi cerita utama, bukan sekadar interior kafe yang estetik. Jangan menyebut “terbaik”, “terjamin”, “single origin”, “fresh roasted setiap hari”, “ethical sourcing” atau klaim serupa tanpa bukti.

### 2.1 Funnel dan tujuan website

| Tahap | Mekanisme | Indikator evaluasi pascaproduksi |
|---|---|---|
| Awareness | Hero dan pengenalan brand | Brand dan kategori dapat dikenali dalam 5 detik pada tes pengguna |
| Interest | Cerita filosofi dan kategori minuman | Klik navigasi produk, section terlihat |
| Consideration | Roasted beans dan pengalaman ruang | Pembacaan kategori, interaksi CTA kontekstual |
| Intent | CTA WhatsApp akhir dan header | Klik CTA; hanya menjadi intent, bukan transaksi berhasil |

Tidak menetapkan target angka konversi atau laporan trafik tanpa baseline. Untuk demo, pengukuran manual dan pengujian fungsional sudah memadai; analytics tidak aktif secara default.

### 2.2 CTA dan perilaku

- Primary hero **Jelajahi kopi** mengarah ke #kopi. Secondary hero **Tanya & pesan** mengikuti konfigurasi kontak.
- Header **WhatsApp** dan penutup **Tanya & pesan via WhatsApp** mempertahankan jalur kontak.
- Produk dan beans: **Tanya pilihan kopi** / **Tanya biji kopi** menuju #pesan; pilihan konteks dapat disampaikan ke CTA akhir melalui state lokal tanpa mengumpulkan data pribadi. Sediakan fallback anchor biasa.
- Semua internal link berfungsi tanpa JavaScript. Link anchor mengikuti pengaturan reduced motion.
- Nomor WhatsApp belum tersedia. Gunakan satu konfigurasi opsional tervalidasi format internasional (digit tanpa tanda plus untuk URL wa.me). Jangan memasukkan nomor palsu atau menyamarkan CTA sebagai tautan aktif.
- Dalam demo tanpa nomor, CTA kontak hero dan header menuju #pesan. Penutup menampilkan status “Kontak WhatsApp belum diaktifkan untuk proyek demonstrasi ini.” Link kembali menuju #kopi.
- Setelah ada nomor resmi yang memang diizinkan untuk menerima kontak demo, CTA eksternal menuju wa.me dengan pesan URL-encoded: “Halo Nareva Coffee, saya ingin bertanya tentang pilihan kopi.” Konteks beans: “Halo Nareva Coffee, saya ingin bertanya tentang pilihan biji kopi untuk seduhan di rumah.”
- Jika CTA membuka tab baru, sertakan rel noopener noreferrer dan beri indikasi aksesibel. Untuk nomor demo, jangan menyatakan pemesanan telah terkonfirmasi.

---

## 3. Information architecture

Header dan footer bersifat global, bukan section konten tambahan. Tujuh section utama dalam elemen main:

| No. | ID | Section | Tujuan | Visual utama | Aksi |
|---:|---|---|---|---|---|
| 01 | #beranda | Hero / The Quiet Ritual | Memperkenalkan brand dan manfaat emosional | Biji kopi full-bleed | Jelajahi kopi, Tanya & pesan |
| 02 | #filosofi | A moment made with care | Menyampaikan karakter artisanal | Macro biji + proses seduh | Baca/pindah ke #kopi |
| 03 | #kopi | Ways to enjoy | Memperjelas kategori yang dapat ditanyakan | Espresso, milk coffee, manual brew | Tanya pilihan kopi |
| 04 | #roastery | From bean to ritual | Mengangkat roasted beans | Kemasan dan biji | Tanya biji kopi |
| 05 | #ruang | The coffee bar | Membayangkan pengalaman ruang | Interior dan lifestyle | Lanjut melihat ritual |
| 06 | #ritual | Make it yours | Menyederhanakan cara memilih | Tipografi + hairline; tanpa foto | Tanya rekomendasi |
| 07 | #pesan | Closing invitation | Memberi jalur kontak jelas | Tipografi besar di surface dark; tanpa foto | CTA WhatsApp/status demo |

**Navigasi desktop:** wordmark → Filosofi · Kopi · Roastery · Pengalaman → WhatsApp. Pengalaman menuju #ruang. Logo kembali ke #beranda. #ritual dan #pesan tetap dapat diakses melalui urutan scroll dan CTA.

**Navigasi mobile:** wordmark + menu button berlabel “Buka menu”. Menu berisi tautan yang sama dan CTA, lalu tutup setelah navigasi atau Escape. Navbar tetap di atas viewport, transparan pada 32 px awal scroll dan beralih ke espresso solid setelahnya. Menu terbuka memakai surface espresso.

---

## 4. Copywriting final & wireframe

Gunakan naskah berikut secara default. Teks dalam label internal bukan bagian dari UI. Tidak ada lorem ipsum. Label atas hanya digunakan jika mengklarifikasi section atau kategori, bukan decorative kicker yang berulang. Heading ditulis dalam sentence case dan boleh dibagi baris sesuai layout, tanpa pemotongan kata otomatis.

### 4.1 Header

- Wordmark: **nareva.** (huruf kecil; titik merupakan bagian desain).
- Descriptor brand pada lockup jika ruang mencukupi: “COFFEE ROASTERY & BAR”.
- Nav: Filosofi / Kopi / Roastery / Pengalaman
- Button: WhatsApp
- Aksesibilitas: label logo “Nareva Coffee — kembali ke beranda”; skip link “Lewati ke konten utama”.

### 4.2 Section 01 — Hero (#beranda)

- Category: “Specialty coffee roastery & coffee bar”
- H1 baris pertama **Kopi, untuk** dan baris kedua **jeda yang berarti.**
- Body “Temukan karakter, aroma, dan kehangatan dalam setiap seduhan.”
- CTA primary “Jelajahi kopi”
- CTA secondary “Tanya & pesan”
- Disclosure: “Konsep demonstrasi oleh Alurnova.”
- Image `01-hero-coffee-beans.png`.

Komposisi terpusat vertikal dan horizontal di atas foto full-bleed. Kategori muted copper, H1 dan lead ivory, tombol utama copper dan tombol sekunder bergaris ivory. Disclosure tetap terlihat di bawah CTA.

### 4.3 Section 02 — Filosofi (#filosofi)

- H2: **Perhatian pada setiap seduhan.**
- Paragraph 1: “Kopi bisa menjadi awal hari, teman bekerja, atau alasan untuk sejenak berhenti. Nareva membayangkan setiap pengalaman itu sebagai ritual yang layak dinikmati sepenuhnya.”
- Paragraph 2: “Karakter biji, cara menyeduh, dan suasana saat menikmatinya memberi setiap cangkir cerita yang berbeda. Kami mengajakmu menemukan cerita yang paling dekat dengan seleramu.”
- CTA text: “Temukan pilihan kopi” → #kopi
- Images: 02-bean-macro, 03-pourover-process.

Layout: ivory; foto macro sebagai panel besar sebelah kiri, heading dan copy di kanan, detail proses lebih kecil di bawah teks/bergeser pada gutter terpisah. Caption informatif opsional dihilangkan agar visual tetap bersih. Tidak ada klaim metode, sumber biji, atau SOP roastery konkret.

### 4.4 Section 03 — Pilihan kopi (#kopi)

- H2: **Tiga cara menikmati kopi.**
- Intro: “Pilih seduhan yang sesuai dengan suasana hari ini, dari rasa yang intens hingga karakter yang lebih lembut.”
- Item A — “Espresso”
  - “Kecil dalam sajian, kaya dalam karakter. Untuk kamu yang menikmati kopi dengan rasa yang lebih tegas.”
- Item B — “Milk coffee”
  - “Espresso bertemu susu dalam sajian bertekstur lembut, untuk momen yang terasa lebih santai.”
- Item C — “Manual brew”
  - “Seduhan perlahan untuk menjelajahi aroma, karakter, dan nuansa rasa kopi.”
- Disclosure: “Kategori dan sajian merupakan ilustrasi konsep, bukan menu aktif.”
- CTA: “Tanya pilihan kopi” → #pesan
- Images: crop `01-hero-espresso.png.png` untuk slot `espresso-menu`, 05-menu-milk-coffee, dan 06-menu-manual-brew.

Layout: header section dua kolom, galeri tiga panel tanpa container card, shadow, price, atau badge. Panel B turun 48px dari A dan C pada desktop; judul dan deskripsi berada persis di bawah foto masing-masing. Foto ditampilkan pada frame konsisten 4:5; 05 dan 06 sudah portrait, sedangkan crop 01 harus mempertahankan cangkir, crema dan saucer. Samakan skala relatif minuman dengan framing, bukan memaksakan warna/komposisi identik. Grid 2 kolom tablet bila ruang kurang; mobile satu kolom dan setiap deskripsi langsung di bawah foto.

### 4.5 Section 04 — Roastery (#roastery)

- Category: “Roasted coffee beans”
- H2: **Bawa ritual kopi pulang.**
- Body: “Bagi yang suka menyeduh sendiri, biji kopi menjadi awal dari banyak kemungkinan. Eksplorasi karakter yang kamu sukai dan metode seduh yang paling nyaman untuk ritual di rumah.”
- Support: “Ceritakan preferensi rasa dan metode seduhmu saat menghubungi kami.”
- CTA: “Tanya biji kopi” → #pesan
- Disclosure: “Kemasan dan produk biji kopi merupakan visual konsep.”
- Image: 07-roastery-packaging.

Layout: dark espresso cover, foto kemasan kiri 7 kolom, konten kanan 4 kolom, 1 kolom sebagai gap visual. Tidak menampilkan berat bersih, roast dates, origin, tasting notes, harga, label sertifikasi, atau klaim ketersediaan.

### 4.6 Section 05 — Coffee bar experience (#ruang)

- H2: **Ruang untuk menikmati waktu.**
- Body: “Nareva membayangkan coffee bar yang hangat dan tenang, tempat aroma kopi, percakapan ringan, dan kesederhanaan ruang berpadu dalam sebuah pengalaman.”
- Secondary: “Datang bersama teman atau nikmati waktu sendiri; setiap jeda punya caranya.”
- Disclosure: “Visual interior merupakan ilustrasi konsep, bukan lokasi yang beroperasi.”
- Images: 08-coffee-bar-interior, 09-coffee-bar-lifestyle.

Layout cream dengan heading dan copy di atas panorama. Foto lifestyle 3:4 di bawah panorama, rata kanan di desktop dengan supporting copy di kiri. Gap antarfoto 48–64 px desktop, 40 px tablet dan 28 px mobile. Supporting copy mengikuti foto lifestyle di mobile. Peta, alamat, jam operasional dan booking tidak termasuk ruang lingkup.

### 4.7 Section 06 — Ritual (#ritual)

- H2: **Temukan kopi versimu.**
- Intro: “Tidak ada satu cara untuk menikmati kopi. Mulailah dari apa yang kamu sukai.”
- Tiga prompt pilihan, bukan langkah pemesanan:
  1. “Suka rasa yang tegas?” — “Eksplorasi sajian espresso.”
  2. “Lebih suka tekstur lembut?” — “Coba pilihan milk coffee.”
  3. “Ingin menyeduh perlahan?” — “Telusuri manual brew atau biji kopi untuk di rumah.”
- CTA: “Tanya rekomendasi” → #pesan
- Image: tidak ada.

Layout: section ivory tipografi editorial; desktop heading, intro dan CTA kiri 5 kolom, tiga baris panduan kanan 6 kolom dengan 1 kolom gap. Setiap baris question + recommendation dengan hairline 1px di antaranya. Tablet kecil dan mobile satu kolom. Padding vertikal 96–112px desktop, 64–72px mobile. Bukan accordion atau kuis palsu; label berupa teks, rekomendasi dapat memuat anchor berlabel jelas bila diperlukan. Jangan mengulang semua deskripsi menu; pertahankan section ringkas.

### 4.8 Section 07 — Penutup (#pesan)

- H2: **Mari mulai dari satu cangkir.**
- Body: “Ingin mengenal pilihan seduhan atau bertanya tentang biji kopi? Ceritakan apa yang kamu cari.”
- CTA active condition: “Tanya & pesan via WhatsApp”
- CTA inactive label: “WhatsApp belum tersedia”
- Inactive message: “Kontak WhatsApp belum diaktifkan untuk proyek demonstrasi ini.”
- Secondary link: “Kembali ke pilihan kopi” → #kopi
- Disclosure: “Nareva Coffee adalah konsep brand fiktif.”
- Image: tidak ada.

Layout: espresso dark full-width; centered heading dan body, CTA/status dan secondary link dalam stack dengan whitespace. Heading 64–76px desktop (dapat dua baris), 38–44px mobile; max-width 820px desktop / 100% mobile. Body max-width 560px, padding vertikal 112–144px desktop, 80px mobile. Tidak ada foto latar, gradient atau dekorasi. Status demo harus terbaca langsung dan tidak tersembunyi.

### 4.9 Footer

- Wordmark “nareva.”
- Descriptor “Specialty coffee roastery & coffee bar”
- Link ringkas: Filosofi / Kopi / Roastery / Pengalaman / Kembali ke atas
- Credit: “Konsep demonstrasi portofolio oleh Alurnova. Nareva Coffee adalah brand fiktif. Seluruh visual, produk, dan ruang merupakan ilustrasi konsep.”
- Tanpa copyright tahun palsu atau tautan media sosial, alamat, kebijakan atau nomor yang belum tersedia. Bila URL Alurnova disediakan, nama Alurnova dapat ditautkan; jika tidak, berupa teks biasa.

---

## 5. Art direction & brand identity

### 5.1 Mood

**Contemporary warm editorial**: hangat, tenang, artistik, tactile, precise, cinematic namun realistis. Referensi arah berupa jurnal desain interior, fotografi specialty coffee dan editorial product photography; tidak menyalin logo atau layout brand nyata.

- **Material hero:** biji kopi sangrai bertekstur, cahaya hangat lateral, bayangan espresso, dan depth of field yang menyisakan ruang gelap untuk teks. Material ceramic, oak, linen, stainless steel, dan batu tetap muncul pada section berikutnya.
- **Gestures:** pouring, grinding, holding a cup, resting. Hindari pose iklan berlebihan, dekorasi rustic, tumpukan karung goni, neon, daun kopi palsu, frame terlalu penuh.
- **Visual contrast:** charcoal gelap sebagai anchor; ivory sebagai ruang bernapas; copper hanya digunakan sebagai sentuhan halus pada elemen fokus.
- **Whitespace:** gunakan modul layout dengan jarak besar, bukan celah kosong tanpa fungsi. Perubahan surface dark/light menyusun ritme.
- **Iconography:** gunakan ikon garis kecil dan konsisten (1.5px–1.75px, 20px/24px) hanya untuk fungsi menu, panah, atau navigasi. Bukan ilustrasi dekoratif kopi.
- **Borders:** hairline 1px, tidak memakai shadow berat, glassmorphism, gradient, pola wallpaper, atau kartu rounded yang generik.

### 5.2 Logo & identity system

**Konsep logo:** bespoke lowercase wordmark “nareva.” dengan konstruksi serif lembut dan proporsi modern. Bentuk n agak geometris, a single-storey jika tetap terbaca, terminal bersih, titik kecil sebagai penanda jeda. Desain huruf khusus harus dikerjakan sebagai vektor, bukan meniru logotype lain.

- Proporsi wordmark sekitar 4:1; clear space minimal tinggi huruf n / 2.
- Lockup utama: wordmark monokrom + descriptor sans uppercase tracking 0.12em di bawahnya.
- Versi horizontal sederhana untuk navbar, lockup stacked untuk footer/kemasan, icon mark monogram n + titik untuk favicon.
- Ukuran target wordmark: 124–146px desktop, 106–118px mobile; minimal 96px untuk lockup tanpa descriptor.
- Versi positive espresso di atas ivory; reverse ivory di atas espresso; copper dapat menjadi warna titik hanya jika kontras memadai.
- Jangan gunakan emboss berlebihan, logo biji kopi/cangkir literal, slogan melingkar atau efek 3D.
- Deliverables vektor: wordmark-dark.svg, wordmark-light.svg, favicon.svg, brand-mark.svg dan lockup-stacked.svg. **Codex bertanggung jawab membuat identitas SVG orisinal** pada fase implementasi, bukan meminta pengguna/generator gambar membuatnya. Gunakan path vektor untuk wordmark final agar tidak tergantung font eksternal; jangan meniru logo lain. Jika preview sementara menggunakan teks, final tetap harus memiliki SVG dan lulus pemeriksaan legibilitas, proporsi, kontras, serta favicon.
- Kemasan fotografi 07 sudah berupa dua pouch kosong yang realistis. Gunakan wordmark desain Codex sebagai label sederhana bila compositing meyakinkan: warna ivory pada pouch cokelat dan espresso pada pouch ivory, perspektif dan tekstur sesuai material. Buat sebagai derivative komposit non-destruktif di direktori kerja/optimized, **jangan menimpa atau menambah compulsory master ke assets-original/**. Jika compositing tidak memadai, gunakan foto kemasan polos sebagaimana disediakan. Tidak boleh menambah berat, origin, sertifikasi atau detail fiktif.

## 6. Palette, typography, spacing & grid

### 6.1 Design tokens

| Token | HEX | Pemakaian |
|---|---|---|
| Espresso | #1C1916 | Navbar, hero, roastery, closing, teks utama pada light |
| Roast dark | #29231F | Footer/secondary dark surface |
| Oat ivory | #F5F0E7 | Surface utama light, teks pada dark |
| Parchment | #EAE1D4 | Variasi light scene, panel status |
| Walnut | #85563D | Aksen teks/tautan pada light setelah uji kontras |
| Copper | #C69A70 | Aksen pada dark; tombol primary dark scene |
| Light muted | #6C6259 | Teks secondary pada light |
| Dark muted | #C4B8AA | Teks secondary pada dark |
| Light border | #CFC3B4 | Hairline dekoratif pada light |
| Dark border | #50463D | Hairline dekoratif pada dark |
| Focus on light | #85563D | Outline fokus 2–3px |
| Focus on dark | #F0C9A1 | Outline fokus 2–3px |

**Aturan semantik:** body utama espresso di ivory atau ivory di espresso. Primary button pada dark: copper fill + espresso label; pada light: espresso fill + ivory label. Hover dark button: #D9AF87; hover light button: #362B23. Accent walnut untuk teks gelap yang mendampingi light; copper di light bukan untuk small copy. Border dekoratif tidak boleh menjadi satu-satunya indikator state. Semua pasangan normal text minimal 4.5:1, large text minimal 3:1, focus/UI essential minimal 3:1 terhadap warna sekitar; verifikasi aktual termasuk hover/disabled.

**Pre-check palet (rasio sRGB dihitung pada warna solid):** espresso/ivory 15.42:1; light muted/ivory 5.24:1; dark muted/espresso 8.99:1; walnut/ivory 5.45:1; copper/espresso 6.88:1; focus dark/espresso 11.31:1. Pasangan ini lolos target teks normal; tetap uji state dan hasil render aktual.

### 6.2 Font system

- Display: **Bodoni Moda** (variable jika tersedia dalam file resmi yang berlisensi; medium, jangan terlalu tipis). Pilihan sengaja editorial namun perlu uji ketajaman pada layar kecil.
- Body/UI: **Manrope** (variable weight 400–700).
- Fallback display: Georgia, serif; fallback sans: system-ui, sans-serif.
- Self-host WOFF2 subset Latin dengan dukungan diakritik bahasa Indonesia/istilah kopi; simpan lisensi. Verifikasi license dan distribusi resmi sebelum mengunduh; jangan memuat font eksternal dari CDN.
- Heading tracking -0.025em sampai -0.045em; body normal, menu 0.01em. Category label 0.09em uppercase.
- Jangan memakai lebih dari dua keluarga font; brand mark adalah artwork tersendiri.

| Role | Desktop ≥1200px | Tablet 768–1199px | Mobile 320–767px | Weight | Line height |
|---|---|---|---|---|---|
| H1 hero | 88–104px fluid | 56–84px pada 768–1023px, lalu skala desktop | 40–48px fluid | 500 | 1 |
| H2 | 58px (48–64 fluid) | 46px | 38px | 500 | 1.08–1.15 |
| H3 | 28px | 26px | 24px | 500 | 1.16 |
| Lead | 19px | 18px | 17px | 400 | 1.65 |
| Body | 16–17px | 16px | 16px | 400 | 1.65 |
| Nav/CTA | 14px | 14px | 14–16px | 600 | 1.3 |
| Label | 12px | 12px | 12px | 600 | 1.45 |
| Disclosure | 13px | 13px | 13px | 500 | 1.5 |

Hero memakai satu H1 dengan dua baris editorial. Ketika pengguna memperbesar teks, baris dapat membungkus dan tinggi section bertambah mengikuti konten. Heading berikutnya memakai H2. Body measure ideal 45–65 karakter.

### 6.3 Layout system

| Breakpoint | Container | Grid | Gutter | Section padding Y |
|---|---|---|---|---|
| 320–479 | full content, margin 20px (16px pada 320 jika perlu) | 4 kolom | 12px | 72px |
| 480–767 | margin 24px | 4 kolom | 16px | 80px |
| 768–1023 | margin 40px | 8 kolom | 20px | 96px |
| 1024–1199 | margin 48px | 12 kolom | 24px | 112px |
| ≥1200 | max 1440px, margin min 64px | 12 kolom | 24px | 128px |
| ≥1600 | max 1440px center | 12 kolom | 32px | 144px |

Spacing tokens: 4, 8, 12, 16, 24, 32, 40, 48, 64, 72, 80, 96, 112, 128, 144px. Heading/body gap 20–24; content/CTA gap 28–32; section header/gallery gap 48 desktop, 28 mobile. Internal panel radius 0–2px; button radius 2px; chips tidak diperlukan. Primary button height ≥52px, padding X 20–24px. Focus ring offset 3px.

Desktop layout boleh melampaui grid ke tepi viewport pada hero dan roastery, tetapi semua text tetap snap ke container. Jangan gunakan absolute posisi sebagai basis layout utama. Asimetri dari span grid, stagger dan ukuran gambar, bukan dari elemen yang tidak dapat direflow.

## 7. Hero composition — implementation blueprint

### 7.1 Desktop (reference viewport 1440 × 900)

- Hero mulai di y=0 dan memakai minimum `100svh` dengan fallback `100vh`. Tinggi dapat bertambah mengikuti konten. Navbar tinggi 76 px berada di atas gambar. Permukaannya transparan di awal, lalu berubah menjadi espresso solid setelah scroll 32 px.
- `picture` full-bleed mengisi frame. Gambar memakai `object-fit: cover` dan titik fokus rendah agar hamparan foreground tetap terlihat. Biji melayang membingkai area tengah yang tenang. Gunakan overlay gelap tipis dan seragam untuk keterbacaan.
- Blok kategori, dua baris H1, lead, CTA dan disclosure terpusat. Pada 1440 px, H1 sekitar 96 px. Jaga ruang di atas foreground dan area aman di bawah navbar. CTA copper mendahului tombol outline.
- Peralihan ke surface ivory Filosofi mengikuti aliran halaman. Scroll-linked parallax terbatas pada foto dan tidak memindahkan frame atau konten.

### 7.2 Tablet (768–1199px)

Pertahankan foto full-bleed dan copy centered. Pada tablet portrait, fokus bergeser ke kanan dan tetap rendah untuk menangkap biji melayang dan foreground. H1 56–84 px pada 768–1023 px, lalu masuk skala desktop. Menu ringkas aktif di bawah 1024 px.

### 7.3 Mobile (320–767px)

- Navbar 64 px dengan target tombol menu minimal 44×44 px. Margin hero 16–24 px dan H1 40–48 px. CTA membungkus bila lebar atau zoom menuntutnya.
- Pada viewport di bawah 768 px dengan rasio ≤3:4, gunakan derivative portrait dari bagian kanan master. Sisakan hamparan biji di tepi bawah dan ruang gelap di belakang teks. Landscape pendek memakai derivative lebar dan tinggi mengikuti konten.
- Kategori, judul, lead, CTA dan disclosure tersedia sejak HTML pertama. Hanya satu sumber hero yang diunduh per viewport.

### 7.4 Desktop reference wireframe (conceptual)

    ┌───────────────────────────────────────────────────────────────────┐
    │ nareva.          Filosofi   Kopi   Roastery   Pengalaman  WhatsApp │
    │                                                                   │
    │                 Specialty coffee roastery & coffee bar           │
    │                           Kopi, untuk                            │
    │                       jeda yang berarti.                         │
    │               Temukan karakter, aroma, dan kehangatan            │
    │                        dalam setiap seduhan.                     │
    │                  [Jelajahi kopi]   [Tanya & pesan]               │
    │                    Konsep demonstrasi oleh Alurnova.             │
    │                       Hamparan biji di foreground                 │
    └───────────────────────────────────────────────────────────────────┘

---

## 8. Asset manifest — nine master sources

### 8.1 Input asset contract

Pengguna menyediakan sembilan foto pada `assets-original/`. Lampiran “Roasted Coffee Beans in Flight.png” disalin byte-for-byte sebagai `01-hero-coffee-beans.png` dengan dimensi 1672 × 941. Dimensi, format aktual, hash, crop dan turunan tersimpan dalam manifest. Master mempertahankan byte, metadata, dan ekstensi sumber.

| ID | Logical stem file (assets-original/) | Rasio sumber terlihat | Pemakaian dan frame | Kandidat lebar derivative px (cap pada crop native) |
|---|---|---|---|---|
| 01 | 01-hero-coffee-beans | 16:9 | Hero full-bleed dan kartu sosial | Lebar 640, 960, 1280, 1600, 1672. Portrait 320, 400, 500, 564 |
| 01 | 01-hero-espresso | 16:9 | Crop 4:5 untuk galeri Espresso | 400, 640, 728 |
| 02 | 02-bean-macro | 4:5 | Filosofi, macro portrait | 480, 768, 1024, 1536 |
| 03 | 03-pourover-process | 3:2 | Filosofi, process inset | 480, 768, 1024, 1200 |
| 05 | 05-menu-milk-coffee | 4:5 | Menu milk coffee, frame 4:5 | 400, 640, 800, 1200 |
| 06 | 06-menu-manual-brew | 4:5 | Menu filter coffee, frame 4:5 | 400, 640, 800, 1200 |
| 07 | 07-roastery-packaging | 5:4 | Roastery, frame 5:4 | 640, 960, 1280, 1600, 2000 |
| 08 | 08-coffee-bar-interior | 16:9 | Panorama interior desktop dan mobile, frame 16:9 | 640, 960, 1280, 1600, 1920, 2560 |
| 09 | 09-coffee-bar-lifestyle | 3:4 | Experience supporting portrait | 480, 768, 1024, 1536 |

Ada sembilan slot foto. Hero lebar dan portrait berasal dari master biji kopi yang sama. Kartu sosial 1200×630 memakai foto hero baru dan wordmark SVG. URL sosial mengikuti origin production yang dikonfigurasi.

Nama aktual dapat berisi ekstensi ganda. Cocokkan menggunakan path persis di manifest dan periksa format dari decoder. Jika sumber hilang atau ambigu, laporkan sebelum mengganti aset.

### 8.2 Crop specification — source-aware

| Slot | Rasio target | Framing / starting point |
|---|---|---|
| Hero lebar | Native 1672:941, frame mengikuti viewport | Pertahankan panorama. Frame memakai cover dengan fokus rendah. Pada tablet portrait, fokus bergeser ke kanan. |
| Hero mobile portrait | Crop 564:941, frame mengikuti viewport | Mulai x=1000, y=0 dari master. Fokus kanan dan rendah mempertahankan biji melayang di kanan dan foreground. |
| Espresso menu | 4:5 | Crop master espresso lama agar cangkir, crema dan saucer utuh dengan skala seimbang terhadap 05 dan 06. |
| Beans macro | 4:5 | Pertahankan foto native, tekstur dan biji fokus tidak hilang |
| Pour-over | 3:2 | Jaga ketel, aliran air, dripper dan carafe; jangan crop tangan secara janggal |
| Milk coffee | 4:5 | Cup dan saucer lengkap, kurangi ruang kosong atas via crop yang halus jika diperlukan |
| Manual brew | 4:5 | Cup kaca lengkap, carafe sebagai konteks di belakang; boleh carafe berada dekat edge sebagaimana original |
| Packaging | 5:4 | Kedua pouch penuh, simpan base/depth; source blank-label valid |
| Interior | 16:9 | Panorama natural, jaga counter, jendela dan kedalaman interior di semua perangkat |
| Lifestyle | 3:4 | Fokus gesture tangan, cup dan tekstur linen; jangan crop objek secara janggal |

Titik crop adalah koordinat ternormalisasi perkiraan dari tampilan, **bukan nilai object-position CSS mentah**. Clamp crop rectangle terhadap dimensi aktual dan lihat hasil screenshot 320/390/768/1440px. Untuk derivative crop, cap lebar pada lebar crop aktual, bukan lebar panorama sumber. Jika kandidat width terakhir melebihi crop, tambahkan ukuran maksimum native yang belum ada bila berguna. Deduplikasi ukuran/format identik. Jangan hasilkan varian baru yang tidak dipakai. Tidak ada jumlah file turunan yang dipaksakan.

### 8.3 Prompt provenance — English (arsip, bukan tugas produksi)

Prompt berikut merangkum niat fotografi untuk referensi visual bila pengguna kelak meminta regenerasi. Seluruh master sudah dipilih; **jangan generate ulang saat implementasi**. Pada foto aktual yang lebih natural, jangan memaksa grade berlebihan; pertahankan detail, imperfect texture, realistic shadow dan sedikit variasi exposure. Hindari terlalu sempurna, terlalu tajam, synthetic sheen, heavy HDR, plastik, atau efek cinematic buatan.

#### 01 — Espresso menu (arsip hero sebelumnya)

    Cinematic luxury editorial photograph of a single espresso in a small matte deep-brown ceramic cup with naturally mottled golden crema, resting on a matching saucer on smoked oak beside dark honed stone, softly blurred contemporary coffee bar behind it. Close three-quarter composition with the cup around 65% from left and below midline, ample safe space around the cup and saucer, tactile foreground, generous negative space, soft directional window light from upper left, controlled warm reflections and deep natural shadow, muted espresso-black, oat-ivory and copper-brown color grade, authentic ceramic glaze and subtle film grain, shot on Hasselblad X2D 100C with an XCD 90mm f/2.5 lens, 16:9 landscape, high-end photorealistic quality, no text, logos, or watermarks.

#### 02 — Bean macro

    Cinematic macro editorial photograph of a small arrangement of roasted coffee beans with natural irregular shapes and visible surface texture on a dark warm stone slab, a few softly blurred beans in foreground and background, precise asymmetric composition and shallow depth of field, grazing soft window light from upper left revealing creases and restrained natural sheen, deep walnut and espresso-brown color grade, fine tactile detail without oily exaggeration, shot on Sony A7R V with a 90mm f/2.8 macro lens, 4:5 portrait, high-end photorealistic quality, no text, logos, or watermarks.

#### 03 — Pour-over process

    Cinematic editorial detail of a barista's natural hands gently pouring a thin stream of hot water from a brushed stainless-steel gooseneck kettle into a cream ceramic pour-over dripper with a paper filter over a glass carafe, minimalist smoked-oak coffee counter and soft coffee bar background, layered close composition focused on the water stream and brewing bed, soft directional window light with realistic metal and glass reflections, muted oat, walnut and espresso color grade, precise material textures, shot on Sony A7R V with a 50mm f/1.8 lens, 3:2 landscape, high-end photorealistic quality, no text, logos, or watermarks.

#### 05 — Menu milk coffee

    Premium specialty coffee editorial product photograph of a single milk-based espresso beverage in a rounded oat-ivory ceramic cup and matching saucer, restrained hand-poured latte art with silky natural microfoam, minimal smoked-oak tabletop against a softly blurred warm dark stone backdrop, matching 45-degree product composition with generous margins, directional upper-left window light, soft realistic shadows, warm oat, walnut and copper-brown color grade, detailed stoneware glaze and believable foam texture, shot on Sony A7R V with an 85mm f/1.4 lens, 4:5 portrait, high-end photorealistic quality, no text, logos, or watermarks.

#### 06 — Menu manual brew

    Premium specialty coffee editorial product photograph of freshly brewed black filter coffee in a clear heat-resistant glass cup on a simple oat stoneware saucer, understated glass serving carafe slightly behind, minimal smoked-oak tabletop against a softly blurred warm dark stone backdrop, matching 45-degree composition with generous margins, directional upper-left window light and natural amber glass reflections, muted espresso, walnut and oat color grade, realistic transparent glass and clean liquid surface, shot on Sony A7R V with an 85mm f/1.4 lens, 4:5 portrait, high-end photorealistic quality, no text, logos, or watermarks.

#### 07 — Roastery packaging

    Cinematic luxury coffee packaging still life of two unbranded specialty coffee bean bags, one deep espresso matte soft-touch bag standing upright and one smaller warm oat matte bag offset behind, a restrained scattering of roasted beans on dark honed stone and smoked oak, architectural asymmetric composition with front-facing blank label areas and generous breathing room, soft directional upper-left studio light, natural folded packaging texture, subdued copper-brown and parchment color grade, realistic shadows and material reflections, shot on Hasselblad X2D 100C with an XCD 55mm f/2.5 lens, 5:4 landscape, high-end photorealistic quality, no lettering, logos, seals, or watermarks.

#### 08 — Coffee bar interior

    Cinematic architectural photograph of an intimate contemporary specialty coffee bar concept, long smoked-oak counter with brushed stainless-steel espresso equipment, warm honed stone, oat plaster walls, sculptural understated lighting, linen and natural wood seating, inviting uncluttered atmosphere. Wide eye-level composition with counter as hero, layered foreground seating and deep interior perspective, soft late-afternoon daylight entering from large windows on the left, realistic metal reflections, muted walnut, cream and espresso color grade, refined tactile architecture, shot on Sony A7R V with a 16–35mm f/2.8 lens at 24mm, 16:9 landscape, high-end photorealistic quality, no readable signage, logos, or watermarks.

#### 09 — Coffee bar lifestyle

    Candid cinematic lifestyle editorial photograph of an adult customer in a simple warm-neutral linen outfit holding an oat ceramic coffee cup near a window at a contemporary coffee bar, face naturally out of frame, smoked-oak table and softly blurred stone and timber interior in the background, intimate off-center composition with hands and cup as hero, warm soft late-afternoon window light from upper left, natural skin texture, believable hand anatomy, restrained walnut and oat color grade, shot on Sony A7R V with an 85mm f/1.4 lens, 3:4 portrait, high-end photorealistic quality, no text, logos, or watermarks.

### 8.4 Art direction consistency & quality control

| Dimension | Campaign standard |
|---|---|
| Key light | Soft natural/shaped window light from upper left; interior daylight left; keep shadow direction physically consistent |
| Tone | Warm-neutral; chocolate blacks, cream highlights, restrained earthy browns; neutral whites rather than orange cast |
| Exposure | Shadows deep but detailed; retain highlights in crema, ceramics, glass and metal; no washed HDR |
| Materials | Dark matte ceramic espresso (01 reuse), oat ceramic (05, 09), smoked oak and honed stone; restrained steel |
| Lens logic | 85–90mm for cup/detail compression, 50mm for process/table, macro for beans/crema, 24mm for interior |
| Focus | Focal subject pin-sharp where appropriate; avoid excessive blur or synthetic depth transitions |
| Grain | Optional very subtle organic grain; do not add grain so heavy it harms compression |
| Human realism | Authentic hands and posture, accurate anatomy, natural wardrobe; no recognizable real individual or fabricated staff identity |
| Color management | sRGB delivery, consistent white balance, apply one restrained campaign grade; avoid crushed black and clipped white |
| Branding | No incidental brand marks, generated text, badges or watermark. Manual approved branding on packaging only |

**Framing/crop guide:** hero menyisakan ruang gelap di tengah untuk judul dan hamparan biji di bawah. Pada viewport sempit, biji di kanan menggantikan pasangan visual di kedua sisi. Galeri mempertahankan siluet cangkir. Panorama interior mempertahankan counter dan jendela, termasuk di mobile.

**Integration order:** periksa crop biji kopi hero, lalu filosofi, crop espresso lama dan galeri, roastery, serta experience. Simpan master dan dokumentasikan setiap isu aset.

**Reject candidate if:** texture plastic or oversharpened; cups/saucers malformed; impossible crema/water physics; latte art looks synthetic; steam exaggerated; fingers malformed; reflection direction contradictory; fake text; bag shape impractical; camera geometry unrealistic; strongly saturated orange/teal look; subject is lost in crop; repeated scene is indistinguishable without narrative function. Compare contact sheet as one campaign before website integration.

### 8.5 Website alt text

Use descriptive alt text only where the image adds information; redundant visual detail can have empty alt if adjacent copy provides equivalent context. Never claim image documents a real shop.

| ID | Default alt |
|---|---|
| 01 (hero) | “Biji kopi sangrai melayang di atas hamparan biji kopi.” |
| 02 | “Detail tekstur biji kopi yang telah disangrai.” |
| 03 | “Seduhan pour-over dengan aliran air dari ketel ke dripper keramik.” |
| 01 (menu crop) | “Espresso dalam cangkir keramik berwarna cokelat gelap.” |
| 05 | “Kopi susu dengan microfoam dan latte art sederhana.” |
| 06 | “Kopi filter dalam cangkir kaca dengan carafe di belakangnya.” |
| 07 | “Ilustrasi konsep kemasan biji kopi berwarna espresso dan oat.” |
| 08 | “Ilustrasi konsep interior coffee bar dengan meja kayu, batu, dan cahaya alami.” |
| 09 | “Ilustrasi seseorang menikmati kopi di dekat jendela coffee bar.” |


---

## 9. Motion design & interaction

GSAP ScrollTrigger mengoordinasikan reveal dan parallax. Lenis pada desktop pointer halus memakai `lerp: 0.08`, `smoothWheel: true`, `syncTouch: false` dan satu GSAP Ticker. ScrollTrigger menerima update Lenis di loop yang sama. Anchor desktop memakai 1,1 detik dan offset navbar dengan fokus serta riwayat browser. Touch dan keyboard scroll memakai perilaku native. CSS smooth anchor tersedia saat Lenis tidak aktif dan pengguna mengizinkan motion.

**Motion language:** hero memakai masked editorial reveal dan zoom-out lambat. Section lain memakai reveal sekali saat masuk dan stagger terukur. CSS ease-out memakai cubic-bezier(0.22, 1, 0.36, 1).

| Scope | Trigger | Animation | Duration / delay | Notes |
|---|---|---|---|---|
| Navbar | Sentinel lepas dari viewport setelah 32 px | Transparan → espresso solid | .32s | IntersectionObserver terpisah dari motion. Surface espresso menjadi fallback. |
| Hero headline | Intro progresif pada kunjungan baru di atas halaman | Reveal per baris melalui mask, y% 78→0 | 1,2s, stagger .12s, power4.out | Clip-path statis memberi ruang untuk descender. Layout H1 tetap. |
| Hero lead | Setelah headline mulai | y 12px→0 | .78s, power3.out | Category dan disclosure tetap stabil. |
| Hero CTA | Setelah lead mulai | y 8px→0, opacity .8→1 | .65s, stagger .12s | Kedua link tetap tersedia sepanjang intro. |
| Hero image | Intro progresif | Scale 1.1→1 | 3,1s, power2.out | Foto tetap terlihat. |
| Hero parallax | Scroll hero pada desktop pointer halus | Picture bergerak 0→3,2% dalam frame dengan overscan 4% | Scrub | Transform picture terpisah dari transform zoom pada img. |
| Philosophy | top reaches 83% viewport | title/text y 18→0, opacity .7→1; image scale 1.025→1 | .65s / .75s | At once; 0.08s stagger max |
| Menu | section near viewport; per item on mobile | rise 16→0, opacity .8→1 | .55s, 0.09s desktop stagger | No sequence gate; each item independently visible |
| Roast | top reaches 82% viewport | content rise 20→0; image scale 1.025→1 | .7s / .8s | No rotate or parallax on mobile |
| Coffee bar | each image enters viewport | photo subtle scale 1.025→1, copy rise 16→0 | .8s / .6s | Desktop optional y ±12px max scroll parallax only if tested and not needed for first release |
| Ritual | top reaches 84% viewport | three rows rise 10→0, stagger | .5s, 0.07s | No accordion |
| Closing | top reaches 85% viewport | title/body rise 12→0, opacity .85→1 | .65s; stagger .08s | Typography only; CTA remains immediately available |
| Primary CTA hover | pointer fine hover only | background transition, optional arrow +3px | .2s, CSS ease-out | No scale bounce; focus visible always |
| Nav links | hover/focus | underline/color change | .18s | Do not shift layout |
| Mobile menu | user click | overlay opacity + short slide 8px | .22s open / .18s close | Escape, focus, restore, lock body only when open |

**Implementation constraints:**

- Initialize once after relevant DOM/layout ready, then measure/recalculate only when required (font/image dimension changes or breakpoint). Register ScrollTrigger only if used, guard against missing library or script failure. Use matchMedia responsive cleanup and teardown on relevant lifecycle.
- Heading, lead, foto dan CTA hadir dengan CSS final yang terbaca. Intro dilewati ketika pembukaan terlambat, pengguna sudah scroll, atau halaman dibuka pada anchor section berikutnya. Transform dan opacity menjadi properti animasi utama.
- Reserve image layout before load. Transforms and opacity only; avoid global will-change. Use transform clipping within media frame, not crop critical content.
- On prefers-reduced-motion: reduce: disable scroll-linked animation, entrance translation/scale, hover displacement and smooth scroll; state changes immediate, opacity transition optional very brief. Layout unchanged.
- On reduced performance/low-end devices: CSS hover plus static images suffice. If animation creates long tasks, remove effects, not content.
- No animations linked to pointer motion on touch. All interactive elements must function keyboard-only and touch-only.
- Scroll padding root menyisakan tinggi navbar + 12 px. Lenis membaca offset itu pada anchor desktop. Pertahankan native scroll restoration.

## 10. Responsive design specification

### Section behavior matrix

| Section | Wide desktop ≥1200 | Tablet 768–1199 | Mobile 320–767 |
|---|---|---|---|
| Header | 76px, nav overlay transparan → solid | nav desktop ≥1024, menu ringkas di bawahnya | 64px, menu aksesibel dan surface solid setelah scroll |
| Hero | Foto full-bleed, H1 88–104px | Foto full-bleed, focal point kanan bawah pada portrait | Crop portrait dari master yang sama, H1 40–48px, tinggi mengikuti konten |
| Philosophy | grid 6 + 5 with offset secondary image | two columns ≥900; else stack | heading/body first, macro then process (DOM reading order preserved) |
| Coffee | 3 columns, middle 48px stagger | 3 columns ≥1024 if readable; else 2 then third | 1 column, no stagger |
| Roastery | 7 + gap + 4 dark | split ≥1024; else stacked | text then image, disclosure near copy |
| Experience | Panorama 16:9 dan lifestyle rata kanan dengan gap 48–64px | Panorama dan foto pendamping dengan gap 40–48px | Panorama natural dan lifestyle dipisahkan 28px, diikuti supporting copy |
| Ritual | 5 + gap + 6 typography split, row dividers | two columns ≥900; else stacked | heading/copy/rows; no image |
| Closing | dark centered typography; max 820px | centered, fluid width | centered copy/CTA/status; no image |
| Footer | two-column info and nav | wrap into columns | vertical, generous link targets |

Define DOM logical reading order: heading + text + related CTA before associated visual group (coffee items: image adjacent to item heading and summary; each item remains contiguous). Desktop grid placement may visually move noninteractive images to left; no interactive tab order changes. At 200% zoom ensure reflow and mobile menu accessible. Content never clipped.

**Mobile rules:** no forced min-width, no hard viewport heights, no horizontal scrolling, minimum hit area 44×44px (design target), avoid margin-negative overlap, body text ≥16px, disclosure ≥13px with sufficient contrast, natural line wrapping, images lazy after hero, menu trigger visible even if JS missing (fallback nav list). Fixed floating CTA not required; use header and in-flow CTA to preserve content/reachability.

**Test widths:** 320, 360, 375, 390, 430, 768, 820, 1024, 1280, 1440, 1920px. Include 390×844 portrait, 820×1180 tablet, 1440×900 desktop. At 320px verify long Indonesian CTA wrapping and menu. At 1920px avoid overly long body lines or stretching gallery.

## 11. Performance, accessibility & SEO

### 11.1 Performance budgets & delivery

These are engineering targets for evaluation, not measured results.

| Metric | Target |
|---|---|
| LCP | ≤2.5s on mobile test profile; aim ≤2.0s desktop |
| INP | ≤200ms in field if collected; local interaction tests responsive |
| CLS | ≤0.1; aim <0.05 |
| Initial HTML + CSS + JS + fonts transferred compressed | ≤250KB combined target, excluding images |
| Initial critical hero asset delivered | ≤350KB desktop AVIF, ≤200KB mobile AVIF target; WebP fallback comparable while preserving quality |
| Initial first viewport transfer | ≤750KB desktop, ≤500KB mobile target including hero and critical resources |
| Full-page image transfer after scrolling | ≤3.5MB desktop, ≤2.5MB mobile target for selected responsive variants (not all generated sizes) |
| Lighthouse mobile (production build) | Performance ≥90, Accessibility ≥95, Best Practices ≥95; automated tests supplement manual checks |
| SEO | Noindex intentional; do not remove it to raise automated SEO score |

- Static server-rendered HTML; no client SPA runtime or third-party dependency unless justified. Ship only needed scripts: nav/menu, CTA context (optional), motion.
- Use responsive picture with AVIF first, WebP second, and optimized JPEG fallback if necessary. Keep source masters outside production asset tree.
- Set accurate source widths/sizes for layout; avoid generating widths above master size. Generate proportionally rounded heights and preserve aspect.
- Hero eager dengan fetchpriority high, dimensi intrinsik dan preload AVIF responsif yang cocok dengan `picture`. `sizes` mempertimbangkan kebutuhan cover oleh lebar dan tinggi viewport. Crop lebar dan portrait memakai kondisi media yang saling melengkapi.
- All other images lazy-load with width/height/aspect ratio and async decoding where appropriate; keep first likely visible after hero prioritized only if actual measurement supports it.
- Menu on mobile must request typical mobile-sized sources, not desktop panorama widths. For desktop gallery sets, effective width around 350–440 CSS px; at DPR2 ~700–880px.
- Start encoder settings around AVIF quality 45–60 and WebP 72–82 (encoder-dependent); tune scene by scene. Beans and visible crema, glass edges, dark gradients in photo must retain detail. Increase quality if artifacts affect premium look; size target is not reason to ruin master.
- Self-host only necessary WOFF2 fonts; subset and preload only critical faces; use font-display swap with reasonable fallback metrics. Test change in wrapping and CLS. No remote font request.
- Use CSS custom properties for visual tokens, utility classes for layout, small custom CSS for bespoke typography/art direction, tree-shaken scripts.
- Keep CSS animation cheap. GSAP and plugin loaded once; no unnecessary frameworks, video, maps, chat widgets, heavy analytics, carousel libraries or popups.
- Build immutable hashed asset URLs with appropriate caching; HTML revalidate/short cache to avoid stale copy. Verify headers after deploy. Use static compression as supported by hosting rather than shipping duplicate compressed files unnecessarily.

### 11.2 Accessibility baseline

Target WCAG 2.2 AA principles; this is a design objective, not a certification.

- Semantic header/nav/main/section/footer, one H1, ordered H2/H3, real anchor destinations. Skip link on first keyboard Tab.
- Document language id. Mark meaningful English passages where necessary; short conventional terms may remain in copy.
- Contrast target 4.5:1 normal text, 3:1 large text and essential UI. Validate all state combinations and links; grey/copper decorative elements are not essential text.
- Text links distinguishable by underline or additional styling, not color alone. Visible 2–3px focus rings with offsets. Keyboard tab order matches logical reading order.
- Buttons for toggles; anchors for navigation. CTA not configured must not be an empty external anchor. Use a noninteractive status display or disabled button with nearby explanatory text; provide functional secondary anchor.
- Mobile menu: accessible name, aria-expanded/aria-controls; if modal, dialog semantics and focus trap, Escape closes, return focus to trigger, background unavailable to screen reader and keyboard while open. Provide no-JS fallback nav rather than leaving menu hidden.
- Avoid hidden or visually clipped content during animation. Do not announce routine scroll state. No autoplay sounds, flashing, or carousels.
- Support zoom up to 200% and reflow down to 320 CSS px, text spacing override, landscape mode, reduced motion, keyboard and touch.
- Images alt per manifest; decorative SVG icons aria-hidden; visible button labels; logo accessible link name.
- Disclosures must be easy to read and not only inside alt/footer. Form none; no unnecessary PII fields, autocomplete or subscription boxes.
- Manual screen reader smoke test (e.g. VoiceOver or NVDA) checks headings, navigation, menu, CTA/status and disclosure; run axe or equivalent plus manual contrast/interaction checks.

### 11.3 SEO and demonstration transparency

- HTML title: “Nareva Coffee — Specialty Coffee Concept | Alurnova”
- Meta description: “Nareva Coffee adalah konsep specialty coffee roastery dan coffee bar oleh Alurnova, dengan eksplorasi espresso, manual brew, roasted coffee beans, dan ritual menikmati kopi.”
- HTML lang=id; viewport standard, UTF-8; unique page title and description.
- Development dan staging memakai meta `noindex, follow`. Worker staging menegaskan `X-Robots-Tag: noindex`. `robots.txt` membolehkan crawler membaca aturan HTML. Sitemap hanya dihasilkan untuk production yang indexable.
- Canonical, Open Graph, Twitter Card, dan URL kartu sosial berasal dari origin production yang dikonfigurasi. Kartu sosial memakai crop biji kopi dari hero dan wordmark.
- JSON-LD production mendeskripsikan `WebSite` dengan nama, bahasa, deskripsi dan atribusi Alurnova. Indexing memerlukan origin valid dan persetujuan eksplisit atas domain serta publikasi.
- No analytics by default. If approved, event names could include cta_whatsapp_click, cta_product_query, menu_open; label CTA location and general category only, never phone or message contents. Check consent requirements if adding trackers.
- Deployment preview should retain demo disclaimers and noindex in both page and host configuration.

---

## 12. Information required before production

| Item | Status | Decision if missing |
|---|---|---|
| The Quiet Ritual, palette and typography | Final design baseline | Implement as specified when user gives Codex execution instruction |
| Wordmark/monogram | Delegated to Codex | Create original SVG as specified; verify before release |
| Eight selected image masters | Supplied, selected | Verify actual local paths/dimensions/file format before integration; no additional generation |
| Actual WhatsApp contact and permission to use it for demo | Not provided | Keep CTA anchored to demo section, non-active final status; no fake number |
| URL/domain and Cloudflare account/target | Not provided | Local build/static preview until deployment configuration approved |
| Alurnova portfolio link | Not provided | Text credit only |
| Brand/actual offerings, verified beans/origin/menu/prices/location | Not applicable for fiction | Do not add; if project evolves into real business, request verified facts and revise copy |
| Font source and licenses | To verify at production | Use approved official/local files, with license; use system fallback until verified |
| Actual image resolutions and extensions | To inspect locally | Record actual source metadata and do not upscale or overwrite masters |
| Contact messaging, external links, tracking policy | Pending | Default no tracking, no form, no external destinations other than approved WhatsApp |
| Trademark availability / name ownership | Not verified | Nareva remains a fictional design concept; check before commercial branding |

No further clarification blocks this specification. Missing real contact prevents enabling a real ordering action, not completing a truthful demo. Deployment credentials are not required to plan or build locally. Do not request secrets within the design document.

---

## 13. Technical design specification — handoff to Codex / Google Antigravity

### 13.1 Scope and priority

**Implement only when the user passes this specification to Codex and requests implementation.** This specification contains requirements, not executable code. Build one route, static output, seven sections, with responsive images, semantic markup and progressively enhanced motion. The document is the source of truth (copy, order, tokens, assets, behavior). Do not silently replace design decisions with theme defaults.

Stack: Astro with static output and TypeScript strict settings; Tailwind CSS + custom CSS; GSAP/ScrollTrigger only for motion matrix above; plain DOM interactions for accessible menu. No React/Vue/Svelte island required. Choose compatible dependency versions at implementation, verify current official Astro/Tailwind/GSAP/Cloudflare docs and lock versions in package manager lockfile. Use one package manager consistently, e.g. npm. No runtime adapter or SSR unless explicitly requested and separately justified.

Cloudflare deployment target: Workers Static Assets serving the generated static distribution. Confirm actual configuration schema and deployment commands against current official deployment documentation during implementation; do not invent account ID, route, worker name or domain. Static root returns built HTML, deep unknown routes return 404, no SPA fallback needed. Preview and production noindex preserved. Deployment is an explicit later step, not part of this deliverable.

### 13.2 Intended file architecture (planning, not code)

    nareva-coffee/
      DESIGN-SPEC.md
      assets-original/
        01-hero-coffee-beans.png  (hero master)
        01-hero-espresso.png.png (espresso menu master)
        02-bean-macro
        03-pourover-process
        05-menu-milk-coffee
        06-menu-manual-brew
        07-roastery-packaging
        08-coffee-bar-interior
        09-coffee-bar-lifestyle
      public/
        brand/          approved SVG wordmark variants, favicon
        fonts/          licensed WOFF2 and required license texts
        images/         derivative variants only
          hero/
          philosophy/
          coffee/
          roastery/
          experience/
        social/         1200×630 preview card
      src/
        pages/
          index.astro
          404.astro (minimal branded not-found and noindex)
        layouts/
          BaseLayout.astro
        components/
          SiteHeader.astro
          SiteFooter.astro
          ResponsiveImage.astro
          CallToAction.astro
          Hero.astro
          Philosophy.astro
          CoffeeMenu.astro
          Roastery.astro
          Experience.astro
          Ritual.astro
          Closing.astro
        data/
          site.ts               contact config, site metadata, nav
          content.ts            canonical Indonesian copy and product categories
          images.ts             generated/validated asset metadata
        styles/
          global.css            tokens, typography, base and layout
        scripts/
          navigation.ts         mobile menu and progressive enhancements
          motion.ts             motion init, responsive cleanup, reduced motion
        utils/
          whatsapp.ts           validation, URL and message context
      scripts/
        optimize-images.*       build-time encoder and manifest generation
      tests/
        accessibility/
        e2e/
      astro.config.*
      package.json
      package-lock.json
      tsconfig.json
      wrangler.*               deployment configuration, verified at build phase
      README.md

A static headers asset/config may be added for noindex and cache policy only after checking supported Cloudflare deployment behavior. Output dist/ only; exclude assets-original/, node_modules and intermediate candidates from public output. Originals remain in project source storage (or approved separately backed-up source storage, with exact mapping intact). Keep them accessible to the user; no image overwrite/deletion during optimized derivative generation.

### 13.3 Component contracts

| Component | Required inputs / behavior |
|---|---|
| BaseLayout | title, description, demo noindex, lang, optional canonical/OG metadata; global tokens and fonts |
| SiteHeader | navItems, site name, contactConfigured; skip link, sticky desktop/mobile nav, menu enhancement |
| SiteFooter | credit string, nav links, optional approved Alurnova URL, fiction disclosure |
| ResponsiveImage | approved asset key, alt, sizes, loading priority, aspect ratio, crop/object position; variant widths/formats and aspect-specific crops from the same master manifest |
| CallToAction | visible label, variant, contextual link/anchor, configured status; disabled status never fake link |
| Hero | headline dua baris, foto biji kopi full-bleed, CTA eksplorasi dan kontak |
| Philosophy | approved copy, 02/03 image slots, anchor link |
| CoffeeMenu | typed collection of 3 products with name, description, asset key and crop slot, no price; espresso derives from 01 |
| Roastery | copy, 07 image, contact anchor with beans context |
| Experience | copy, 08/09 images, visual disclosure |
| Ritual | copy, 3 guidance rows, recommendation context; typography only |
| Closing | copy, central WhatsApp config, status and fallback link; typography only |
| Motion module | init/cleanup, breakpoint and reduced-motion conditions, static fallback |

**Data model rules:** site name, locale, demo flag (true), optional WhatsApp number and optional URLs, array of nav anchors, section content. Product item has id, title, description, imageKey only. Image entry contains original path, actual width/height, format/variants, crop rectangles and focal point plus alt per slot. One source may have multiple derivative slots. No inventory, ratings, SKU, location, price or contact placeholders in rendered UI. TypeScript validation should fail build for missing required assets or invalid declared dimensions; optional contact gracefully disables instead of generating URL.

**CTA context:** only allow known category/context keys, no arbitrary external destinations. Context optional and nonpersistent; default message remains valid when JS is unavailable. Keep single source of configuration for active vs inactive contact status.

### 13.4 Image pipeline contract

1. Verify nine masters in assets-original/, including byte equality between the new PNG and its attachment, and preserve the eight previous hashes.
2. Derive both hero crops from `01-hero-coffee-beans.png` and the espresso menu crop from `01-hero-espresso.png.png`. Normalize derivatives to sRGB.
3. Generate AVIF and WebP responsive variants at only useful listed widths, capped at native crop width. Optional JPEG fallback if needed, not a mandatory duplicate for all sizes. Avoid upscaling; round dimensions to preserve ratio and deduplicate variants.
4. Use names such as public/images/coffee/espresso-menu-w800.avif and espresso-menu-w800.webp, source=01; other examples hero/hero-wide-w1280.avif and hero/hero-portrait-w640.webp. Use hash/revisioned cache URL where appropriate. Emit manifest recording source path, crop rectangle, actual variant dimensions, bytes and format.
5. Use verified image encoder at build time; generated outputs in public/images/ or Astro build asset pipeline chosen once, not duplicates. If implementing with a separate encoder, all selected derivatives emitted under public/images/ and consumed by ResponsiveImage.
6. Match sizes to hero cover and menu grid. Inspect the selected source in throttled network and verify it matches the preload on mobile, tablet and desktop.
7. Missing approved source image should block final acceptance; placeholder may be used only in labeled work-in-progress local prototype, never delivered as final.
8. Do not include masters, unused candidate images, duplicate large fallback images or all variants on first page load. Check build output asset tree.

### 13.5 Static build, deployment and test workflow

| Phase | Expected work and checkpoint |
|---|---|
| 1 — Foundation | Confirm latest compatible stack, install fonts with licenses, define tokens, implement semantic static structure and canonical content |
| 2 — Asset integration | Inspect 8 supplied masters, create SVG logo with Codex, review contact sheet, generate responsive derivatives and manifest; no new photos |
| 3 — Visual assembly | Implement hero first, then seven sections, maintain responsive breakpoints and disclosures |
| 4 — Interactions | Mobile menu, anchor logic, optional configured WhatsApp, GSAP enhancements under reduced-motion policy |
| 5 — Verification | type check, lint if configured, production build, screenshot and keyboard/axe tests, link checks, image budgets |
| 6 — Static preview | test built dist with production-like local preview; verify noindex and no fake links |
| 7 — Deployment (separate approval) | configure Workers Static Assets for exact user-approved project/domain, publish static dist, verify served HTML/headers and assets |

**Quality workflow:** take full-page desktop/mobile screenshots and viewport hero screenshots, compare with intent and token rules. Inspect each section at native size and screen width, not just automated score. Test no JS, reduced motion, slow network, high DPR, 200% zoom, keyboard, viewport change, missing optional contact, and configured contact with a controlled authorized number in test environment. Do not send real WhatsApp messages during QA; inspect intended destination and encoded text.

**Security/privacy:** no exposed secrets, no database, no server API, no form storage, no personal data in query beyond generic message, no unnecessary third-party scripts, no external dependencies loaded from unknown domains. Validate optional external URLs against intended schemes/host, keep links secure. Apply conservative static CSP/headers when compatible with the actual built assets; verify rather than break Astro scripts. Noindex is not access control.

### 13.6 Non-negotiable implementation constraints

- Do not fabricate business facts or make the demo appear to operate.
- Do not use generic coffee template, repetitive card grids, decorative overline on every section, text artifacts in photos, unrelated imagery or overuse visual effects.
- Preserve one-page hierarchy, copy and seven sections; request design approval before structural changes.
- Implement a graceful disabled contact state until confirmed approved number.
- Preserve source images and font licenses. No unapproved external imagery.
- Do not deploy or publish without a later explicit instruction. No code in the present design phase.

---

## 14. Acceptance criteria (definition of done)

Treat criteria as observable checks. All P0 must pass; P1 defects must be fixed or expressly accepted with documented tradeoff. The design spec alone does not mean these production tests have passed.

| ID | Priority | Acceptance check |
|---|---|---|
| A01 | P0 | One static route with exactly seven main sections in approved sequence; header/footer outside count; one H1 |
| A02 | P0 | All visible Indonesian copy matches approved baseline or documented approved revisions; no placeholders/lorem ipsum |
| A03 | P0 | Demo disclosures in hero, products, beans, interior, closing, footer; no false claims, fake price, fake review, address or history |
| A04 | P0 | CTA header/hero and all anchors lead to correct section; with missing WhatsApp number, final contact status explains unavailability, no fake external link |
| A05 | P0 | With approved contact configured, URL uses intended validated number and encoded generic context; test does not send message |
| A06 | P0 | Nine masters byte-preserved. Wide and portrait hero use the new bean master, and Espresso uses the previous espresso master. |
| A07 | P0 | Images have valid source variants, sizes, intrinsic dimensions and alt; no broken asset, generated lettering, malformed cups, hands or material physics |
| A08 | P0 | At 320/390/768/1024/1440/1920px no horizontal overflow, overlap, unreadable CTA, clipped text or missing content |
| A09 | P0 | Keyboard reaches all links/buttons; menu Escape, focus management, reduced motion, JS-disabled fallback verified |
| A10 | P0 | Normal-text/large-text/UI contrast validated; navigation meaningful labels; menu target ≥44px; no invisible focus |
| A11 | P0 | Production build and TypeScript checks pass; outputs static, no server dependency; unknown path handles 404 |
| A12 | P0 | noindex present in built HTML and verified in deployment preview; no accidental indexable duplicate routes; originals not served publicly |
| A13 | P0 | Mobile menu and CTA remain functional despite motion module failure; no JS error preventing navigation |
| A14 | P1 | Hero fills the viewport or grows with content. The centered headline, both CTAs, mobile foreground beans, transparent-to-espresso navbar, and short landscape fallback are visually verified. |
| A15 | P1 | Menu trio alignment, consistent photography scale/lighting, whitespace and offset feel editorial; no UI card chrome |
| A16 | P1 | Roastery, coffee bar and typography-only Ritual/Closing vary composition but share coherent tokens and surface rhythm; original SVG logo remains legible |
| A17 | P1 | No harsh HDR, orange cast, plastic sheen or illegible brand placement; compare assets in contact sheet |
| A18 | P1 | Motion durations and easing satisfy matrix, appear subtle, do not block content or increase layout shifts; no hover reliance |
| A19 | P1 | Performance budget tested via production build on mobile Lighthouse profile, 3 runs median for lab metrics; note device/network/test settings; INP field metric not claimed without data |
| A20 | P1 | Required meta, language, approved OG/social card (if deployment URL known), alt and logo favicon are correct; ignore intended noindex SEO flag |
| A21 | P1 | Full-page screenshot reviewed at desktop/mobile, every section inspected; test zoom 200%, touch, slow network, high DPR and theme contrast |
| A22 | P1 | Source repo/workspace retains DESIGN-SPEC.md, approved assets-original/, build config, lockfile and README with run/build/verify instructions |

### 14.1 Creative evaluation rubric

Score from 0–5 per dimension using actual production screenshots and interaction (not this blueprint). Weighted total out of 100.

| Dimension | Weight | 5/5 criteria |
|---|---:|---|
| Art direction & image curation | 25 | Images feel like one realistic specialty coffee campaign; subjects and materials consistently styled |
| Typography & hierarchy | 20 | Hero and sections immediately legible, editorial scale and confident hierarchy without forced decoration |
| Composition & spacing | 20 | Strong deliberate asymmetry, alignment, responsive rhythm, no filler cards |
| Brand credibility & clarity | 15 | Value proposition and categories clear, demo transparency intact, tone refined but approachable |
| Motion & interaction | 10 | Polished and restrained, no performance penalty or accessibility regression |
| Engineering & responsiveness | 10 | Static build, optimized assets, responsive and accessible, noindex verified |

**Release target:** ≥90/100 design review and no P0 defect. Aesthetic rating is subjective, report actual review findings rather than claiming perfection.

---

## 15. Production handoff checklist

- [x] Set The Quiet Ritual creative direction, palette, typography, seven-section baseline.
- [x] Preserve the eight previous photographs and add the supplied coffee-bean PNG.
- [ ] Verify exact local originals, image metadata, crop and campaign contact sheet during implementation.
- [ ] Codex creates original vector logo, review favicon and wordmark.
- [ ] Confirm approved WhatsApp number or retain transparent inactive demo state.
- [ ] Verify font licenses and prepare exact wordmark/monogram SVG assets.
- [ ] Implement Astro static baseline following sections 3–7 and 13.
- [ ] Integrate responsive derivatives and preserve originals.
- [ ] Implement progressive enhancements and accessibility tests.
- [ ] Confirm acceptance criteria, screenshots, performance and noindex.
- [ ] Obtain explicit approval for deployment if requested later.

**Production decision log:** versi 1.2 menambahkan master biji kopi, mengganti split hero dengan komposisi sinematik terpusat, dan mempertahankan espresso lama untuk galeri. Navigasi overlay, parallax terkontrol, masked reveal, serta CTA hero direvisi. Tujuh section, palet, identitas, Lenis desktop, dan jalur kontak demo dipertahankan. Hasil QA dicatat terpisah dari spesifikasi ini.

## 16. Instruksi eksekusi singkat untuk Codex

Gunakan sembilan master dan keputusan desain di atas. Verifikasi type check, build static, screenshot desktop/tablet/mobile, input scroll, reduced motion, CLS, noindex dan fallback tanpa JavaScript. Publikasi menunggu persetujuan.

**End of design specification.**
