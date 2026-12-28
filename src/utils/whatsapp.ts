const messages = {
  general: 'Halo Nareva Coffee, saya ingin bertanya atau mengajukan pesanan. Pilihan kopi: … Jumlah: …',
  beans: 'Halo Nareva Coffee, saya ingin bertanya tentang pilihan biji kopi untuk seduhan di rumah.',
} as const;

export type ContactContext = keyof typeof messages;

export function resolveWhatsApp(number: string | undefined) {
  if (!number || !/^[1-9][0-9]{7,14}$/.test(number)) return null;

  return {
    general: `https://wa.me/${number}?text=${encodeURIComponent(messages.general)}`,
    beans: `https://wa.me/${number}?text=${encodeURIComponent(messages.beans)}`,
  };
}
