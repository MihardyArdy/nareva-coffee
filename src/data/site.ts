import { resolveWhatsApp } from '../utils/whatsapp';

export const site = {
  name: 'Nareva Coffee',
  lang: 'id',
  demo: true,
  title: 'Nareva Coffee — Specialty Coffee Concept | Alurnova',
  description: 'Nareva Coffee adalah konsep specialty coffee roastery dan coffee bar oleh Alurnova, dengan eksplorasi espresso, manual brew, roasted coffee beans, dan ritual menikmati kopi.',
  descriptor: 'Specialty coffee roastery & coffee bar',
  logoLabel: 'Nareva Coffee — kembali ke beranda',
  credit: 'Konsep demonstrasi portofolio oleh Alurnova. Nareva Coffee adalah brand fiktif. Seluruh visual, produk, dan ruang merupakan ilustrasi konsep.',
  contact: resolveWhatsApp(import.meta.env.NAREVA_WHATSAPP),
  nav: [
    { title: 'Filosofi', href: '#filosofi' },
    { title: 'Kopi', href: '#kopi' },
    { title: 'Roastery', href: '#roastery' },
    { title: 'Pengalaman', href: '#ruang' },
  ],
} as const;
