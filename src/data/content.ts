import type { ImageKey } from './images';

interface Product {
  id: string;
  title: string;
  description: string;
  imageKey: ImageKey;
}

export const contactLabel = 'Ajukan pesanan via WhatsApp';

export const hero = {
  titleLines: ['Kopi, untuk', 'jeda yang berarti.'],
  body: 'Temukan karakter, aroma, dan kehangatan dalam setiap seduhan.',
  explore: 'Jelajahi kopi',
  contact: 'Tanya & pesan',
  disclosure: 'Konsep demonstrasi oleh Alurnova.',
};

export const philosophy = {
  title: 'Perhatian pada setiap seduhan.',
  body: 'Dalam seduhan pour-over, tuangan pertama membasahi bubuk kopi. Air kemudian dituang bertahap dan mengalir melalui filter ke dalam wadah.',
};

export const coffee = {
  title: 'Tiga cara menikmati kopi.',
  intro: 'Mulai dari seduhan pekat, kopi dengan susu, atau kopi yang diseduh lewat filter.',
  products: [
    {
      id: 'espresso',
      title: 'Espresso',
      description: 'Seduhan pekat dalam porsi kecil.',
      imageKey: 'espressoMenu',
    },
    {
      id: 'milk-coffee',
      title: 'Milk coffee',
      description: 'Espresso dan susu, dengan tekstur lebih lembut.',
      imageKey: 'milkCoffee',
    },
    {
      id: 'manual-brew',
      title: 'Manual brew',
      description: 'Pada pour-over, air dituang perlahan melalui filter.',
      imageKey: 'manualBrew',
    },
  ] satisfies Product[],
  disclosure: 'Kategori dan sajian merupakan ilustrasi konsep, bukan menu aktif.',
  orderDisclosure: 'Pilihan di bawah adalah contoh sajian. Tanyakan ketersediaannya lewat WhatsApp.',
  cta: 'Bantu saya memilih',
};

export const roastery = {
  category: 'Roasted coffee beans',
  title: 'Biji kopi untuk seduh di rumah.',
  body: 'Untuk pour-over, mulai dengan gilingan sedang, lalu sesuaikan dengan hasil seduhanmu.',
  brewLink: 'Lihat contoh seduhan manual',
  contactLink: 'Tanya biji kopi',
  disclosure: 'Kemasan dan produk biji kopi merupakan visual konsep.',
};

export const experience = {
  title: 'Jeda di meja kopi.',
  body: 'Nareva membayangkan sebuah coffee bar dengan tempat duduk dekat jendela dan ruang untuk berbagi satu meja.',
  support: 'Cahaya jendela jatuh di meja kayu.',
  disclosure: 'Visual coffee bar merupakan ilustrasi konsep.',
};

export const ritual = {
  title: 'Temukan kopi versimu.',
  prompts: [
    { question: 'Saya suka kopi yang pekat', reply: 'Mulai dari Espresso jika kamu ingin rasa kopi yang terkonsentrasi dalam satu sajian kecil.', productId: 'espresso' },
    { question: 'Saya ingin tekstur lebih lembut', reply: 'Coba Milk coffee jika kamu suka perpaduan espresso dengan tekstur susu.', productId: 'milk-coffee' },
    { question: 'Saya ingin mencoba seduh dengan filter', reply: 'Mulai dari pour-over jika kamu ingin mencoba mengatur cara menuang sendiri.', productId: 'manual-brew' },
  ],
} as const;

export const closing = {
  title: 'Tentang konsep Nareva.',
  body: 'Nareva membayangkan specialty coffee roastery dan coffee bar lewat tiga cara menikmati kopi.',
  inactiveMessage: 'Pemesanan dan kontak WhatsApp belum tersedia.',
  orderNote: 'Kirim pilihan kopi dan jumlahnya lewat WhatsApp. Ketersediaan dan harga dikonfirmasi di chat sebelum pesanan disepakati.',
  explore: 'Kembali ke pilihan kopi',
  disclosure: 'Nareva Coffee adalah konsep brand fiktif.',
};
