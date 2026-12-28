# Nareva Coffee — Blueprint UI/UX

**Untuk Alurnova · Acuan UI/UX v3**

Nareva mengambil arah **Cinematic Artisan Editorial**. Hero menetapkan suasana, satu adegan seduh mengantar pengunjung ke menu, lalu foto kemasan dan adegan Coffee Bar membangun identitas merek. Pilihan kopi menjadi bagian paling mudah dipindai. Pengunjung yang belum tahu pilihannya bisa menggunakan Ritual dan kembali ke sajian yang sesuai.

Acuan desainnya adalah homepage sebelum redesign yang diperiksa pada enam lebar antara 320 dan 1440 px. Halaman dan aset editorial versi 1.3 menerapkan rancangan ini. [Desktop baseline](qa/screenshots/page-1440.png) · [Mobile baseline](qa/screenshots/page-390.png)

## 1. Apa yang perlu diperbaiki

| Bagian | Yang terlihat sekarang | Keputusan UI/UX |
| --- | --- | --- |
| **Hero** | Hierarki judul, ruang tengah pada foto, dan dua CTA sudah jelas. | Pertahankan komposisi, foto biji terbang, ukuran judul, dan motion. |
| **Filosofi** | Makro biji mengulang tema pembuka dan mengalahkan adegan seduh. | Satu foto proses yang lebih besar, dengan aksi manusia langsung terbaca. |
| **Pilihan Kopi** | Stagger desktop memberi karakter. Pada 390 px, tiga foto berukuran sekitar 350 × 438 px membuat perbandingan terlalu panjang. | Espresso sebagai foto utama. Dua sajian lainnya tampil sebagai entri ringkas yang setara secara informasi. |
| **Roastery** | Dua pouch tanpa identitas dan foto beige tampak seperti panel terpisah dari bidang espresso. | Satu pouch Nareva yang terbaca dalam foto gelap dengan cahaya hangat terarah. |
| **Coffee Bar** | Panorama mengambil porsi terbesar. Hubungan antara interior dan manusia muncul terlambat. | Adegan manusia memimpin. Pertahankan panorama kecil hanya bila menambah konteks. |
| **Ritual** | Tiga baris terasa pasif dan mengulang menu. | Tiga pilihan interaktif, masing-masing mengantar ke satu sajian. |
| **Penutup** | Status kontak tampak seperti tombol. Section terlalu tinggi untuk isi pendek. | Blok rata kiri yang ringkas. Status dibaca sebagai informasi dan tautan kembali ke menu terlihat jelas. |

## 2. Sistem tampilan

- **Grid.** Pada 1440 px gunakan margin 64 px dan grid 12 kolom dengan gutter 24 px. Tablet memakai 8 kolom. Di 390 px gunakan margin 20 px dan alur satu kolom. Spasi antarunsur terkait 16–24 px di mobile dan 24–40 px di desktop. Pada 320 px dan zoom 200%, biarkan entri menyusun ulang bila teks kehilangan ruang baca.
- **Tipografi.** Bodoni Moda untuk judul dan Manrope untuk isi, label, serta navigasi. H2 utama mulai dari 56–64 px desktop dan 36–42 px mobile. H3 menu 26–30 px desktop dan 23–26 px mobile. Body 16–18 px dengan lebar paragraf sekitar 48–55 karakter per baris. Pertahankan ukuran hero saat ini.
- **Warna.** Ivory `#F5F0E7` menjadi bidang baca utama. Gunakan parchment `#EAE1D4` pada Pilihan Kopi dan espresso `#1C1916` pada Roastery serta Penutup. Copper `#C69A70` pada gelap dan walnut `#85563D` pada terang menyatukan bahasa aksen. Kontras pasangan solid masing-masing 6,88:1 pada espresso, 5,45:1 pada ivory, dan 4,78:1 pada parchment.
- **Tombol dan tautan.** Pertahankan hierarki dua CTA hero. Di bawah hero, gunakan tautan bergaris bawah untuk perpindahan antarbagian. Bentuk tombol isi penuh menandai satu aksi utama yang tersedia. Link navigasi dan pilihan punya focus ring serta area klik minimal 44 px. Informasi kontak demo tampil sebagai teks.
- **Fotografi.** Variasikan jarak kamera. Proses seduh memakai medium close-up, Espresso menampilkan sajian utuh, Milk coffee memperlihatkan detail tekstur, dan Coffee Bar kembali ke medium-wide. Pertahankan cahaya dari arah yang konsisten, warna kulit natural, dan warna material yang beragam melalui keramik, kayu, dan kertas kemasan. Logo terlihat jelas pada pouch. Foto Coffee Bar tetap berpusat pada gestur manusia.

## 3. Komposisi per section

### Hero · `#beranda`

Pertahankan hero full-bleed, posisi fokus foto, headline, navbar, dan dua CTA. Bagian pertama sesudah hero langsung berpindah ke ivory. Perbedaan permukaan memberi awal bab baru tanpa transisi tambahan.

### Filosofi · `#filosofi`

**Desktop.** Tempatkan H2 dan satu paragraf pendek pada kolom 2–7. Geser tepi kiri foto proses ke kolom 4 dan akhiri di kolom 11. Gunakan rasio 3:2 serta jarak 32 px dari teks. Foto memperlihatkan tangan, ujung ketel, garis air, dan dripper dalam satu frame. Garis air menjadi pusat perhatian.

**Tablet dan mobile.** Satu alur H2, paragraf, lalu foto selebar konten. Mulai dengan frame 4:3 di mobile. Pakai 3:2 jika crop menyembunyikan ketel atau dripper. Foto tampil statis. Dengan satu bidang foto, pengunjung segera melihat perubahan dari biji kopi ke tindakan menyeduh.

### Pilihan Kopi · `#kopi`

**Desktop.** Di atas bidang parchment, tempatkan judul dan pengantar pendek di kiri. Espresso mengisi kolom 1–7 dengan foto 5:4 dan keterangannya di bawah. Dua sajian pendamping mengisi kolom 9–12. Milk coffee memiliki foto detail 4:3 di atas teks. Manual brew tampil sebagai foto 3:4 di samping teks dengan lebar sekitar 112–144 px. Gunakan garis tipis untuk memisahkan dua entri pendamping. Nama ketiganya tetap menggunakan gaya H3 yang sama.

**Tablet dan mobile.** Tablet memakai Espresso di baris utama dan dua pendamping di bawahnya. Di 390 px, satu foto Espresso selebar 350 px mengambil tinggi sekitar 280 px. Milk coffee dan Manual brew memakai foto 96 px dengan nama dan satu baris deskripsi di samping. Letakkan “Bantu saya memilih” di dekat pengantar dan uji agar seluruh section selesai dalam sekitar 1.200 px pada 390 px dengan ukuran teks default. Deskripsi menu dan tautan terlihat tanpa interaksi. Espresso boleh dominan sebagai gambar, sementara tiga kategori tetap mudah dibandingkan.

### Roastery · `#roastery`

**Desktop.** Surface espresso. Teks rata kiri di kolom 1–4, foto pouch 5:4 di kolom 6–12. Turunkan tepi atas foto sekitar 24–40 px dari awal judul memakai grid. Gunakan latar foto yang dekat dengan espresso, cahaya samping hangat, dan label oat pada pouch gelap. Jadikan wordmark Nareva titik perhatian yang terbaca. Sisakan bayangan pada dasar pouch agar terasa berpijak pada meja.

**Tablet dan mobile.** Urutan judul, kalimat pendek dan status konsep, foto, lalu tautan “Lihat contoh seduhan manual”. Cek pada 390 px bahwa wordmark masih terbaca, pouch tidak terpotong, dan batas foto terasa tenang di atas bidang espresso. Gunakan zoom-out ringan hanya pada foto desktop bila label tetap tajam. Teks dan tautan tampil stabil.

### Coffee Bar · `#ruang`

**Desktop.** Letakkan judul dan keterangan konsep sebelum foto. Adegan utama 3:2 memakai kolom 1–9. Pusatkan gestur dua orang berbagi cangkir, dengan ruang di belakang yang memberi konteks. Panorama sekunder 16:9 berada di baris berikutnya pada kolom 9–12, dengan jarak antarframe sekitar 48–64 px. Caption pendek dapat rata kiri dengan judul bila membantu membaca adegan.

**Tablet dan mobile.** Adegan manusia selebar konten, lalu satu catatan pendek dan foto ruang bila dibutuhkan. Panorama maksimal sekitar 80% dari lebar konten dan rata kanan, dengan jarak 24–32 px antarfoto. Kedua frame punya ruang sendiri. Lepas panorama bila pengunjung sudah bisa memahami ruang dari foto utama. Parallax opsional hanya pada foto utama desktop, maksimal ±6 px di dalam frame. Mobile memakai foto statis.

### Ritual · `#ritual`

**Desktop.** Judul dan tiga pilihan berada di kolom 3–10. Tiap baris setinggi minimal 56 px dengan garis pemisah dan indikator buka/tutup di kanan. Label pilihan menggunakan bahasa sehari-hari. “Saya suka kopi yang pekat” membuka Espresso, “Saya ingin tekstur lebih lembut” membuka Milk coffee, dan “Saya ingin mencoba seduh dengan filter” membuka Manual brew. Setiap jawaban menampilkan satu kalimat alasan dan satu tautan ke sajian.

**Tablet dan mobile.** Gunakan baris selebar konten dengan target sentuh minimal 44 px. Jawaban membuka tepat di bawah pilihannya. Tautan menuju sajian dengan offset header dan fokus keyboard pada tujuan. Pakai disclosure HTML native agar tetap bisa digunakan tanpa JavaScript. Foto tambahan tidak diperlukan. Kontras garis, label, dan indikator cukup untuk membuat bagian ini terbaca sebagai kontrol.

### Penutup · `#pesan`

**Desktop.** Ringkas penutup di atas bidang espresso. Judul dan keterangan demo pada kolom 1–6. Status kontak dan “Kembali ke pilihan kopi” pada kolom 8–12. Gunakan padding vertikal sekitar 64–88 px. Footer langsung menyusul dengan wordmark, atribusi Alurnova, dan tautan kembali ke atas.

**Tablet dan mobile.** Satu alur rata kiri dengan jeda 16–24 px. Tinggi mengikuti isi. Status “Pemesanan dan kontak WhatsApp belum tersedia” terlihat sebagai teks. Dari header, label “Kontak” dapat menuju bagian ini dalam mode demo. Hero tetap memakai “Tanya & pesan”.

## 4. Urutan keputusan visual

1. **Roastery dan Pilihan Kopi.** Mulai dari perbandingan screenshot 1440 dan 390 px. Beri perhatian pada kesatuan foto dengan background, keterbacaan label pouch, dan kemudahan menemukan tiga sajian di layar kecil.
2. **Filosofi dan Coffee Bar.** Bandingkan urutan gambar pada tampilan penuh. Adegan seduh harus terasa jelas setelah hero, lalu Coffee Bar mengubah skala dari detail produk ke interaksi manusia. Gunakan 768 px untuk menangkap tumpukan gambar yang terlalu tinggi.
3. **Ritual dan Penutup.** Uji tiga tugas utama. Temukan sajian, pilih berdasarkan preferensi, dan pahami status pemesanan. Pastikan semuanya dapat dicapai lewat touch, keyboard, dan navigasi anchor.
4. **Motion setelah layout.** Mulai dari komposisi statis. Pertahankan koreografi hero, prioritaskan satu gerakan kecil pada pouch atau Coffee Bar, dan gunakan feedback singkat untuk kontrol. Reduced motion menampilkan posisi final.

Cek hasil pada 320, 390, 768, 1024, dan 1440 px, termasuk keyboard dan zoom 200%. Kriteria visualnya adalah foto penting tetap terbaca, teks dan gambar punya jarak yang disengaja, tiap aksi punya tujuan, serta tak ada overlap atau clipping. Screenshot implementasi tersedia untuk [desktop](qa/uiux-screenshots/page-1440.png), [tablet](qa/uiux-screenshots/page-820.png), dan [mobile](qa/uiux-screenshots/page-390.png).

Tampilan utama memakai satu pouch bermerek pada bidang gelap, satu foto menu utama dengan dua entri ringkas, dan satu pemilih kopi sederhana. Hero, logo, palet utama, tujuh section, status fiktif, dan fondasi teknis tetap menjadi acuan.
