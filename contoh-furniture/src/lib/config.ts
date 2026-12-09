// Konfigurasi toko. Semua nilai NEXT_PUBLIC_* BERSIFAT PUBLIK (ikut ke browser), bukan secret.

// Sumber: Informasi.txt & caption Instagram @contohfurniture
const DEFAULT_WA_NUMBER = '62895636495441';

/**
 * Bersihkan nomor WA ke format internasional tanpa "+" dan spasi (contoh: 628123456789).
 * Awalan "0" diubah menjadi "62". Mengembalikan null kalau formatnya tidak valid.
 */
export function normalizeWaNumber(raw: string): string | null {
  let digits = raw.replace(/\D/g, '');
  if (digits.startsWith('0')) digits = `62${digits.slice(1)}`;
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

const waNumber = normalizeWaNumber(process.env.NEXT_PUBLIC_WA_NUMBER ?? DEFAULT_WA_NUMBER);
// Gagalkan build kalau nomor salah, supaya tidak ada tombol WA yang rusak di production
if (!waNumber) {
  throw new Error('NEXT_PUBLIC_WA_NUMBER tidak valid. Gunakan format 628xxxxxxxxxx.');
}

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME ?? 'Contoh Furniture',
  tagline: 'Contoh Website Katalog Furnitur',
  description:
    'Contoh Furniture: furnitur kayu jati solid buatan pengrajin lokal. Nakas, bufet & credenza, meja TV, meja tamu, dan meja makan bergaya minimalis, retro, dan Scandinavian. Bisa custom ukuran, pesan via WhatsApp.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://porto-contoh-furniture.vercel.app',
  waNumber,
  // Tampilan nomor untuk dibaca manusia
  waDisplay: '0895-6364-95441',
  instagram: 'https://www.instagram.com/',
  instagramHandle: '@contohfurniture',
  threads: 'https://www.threads.com/@contohfurniture',
  tiktok: 'https://www.tiktok.com/',
  tiktokHandle: '@contohfurniture',
  facebook: 'https://www.facebook.com/',
  email: 'halo@contohfurniture.id',
  // Sumber: caption Instagram ("Workshop : ...")
  address: 'Jl. Contoh No. 1, Kota Anda (alamat dummy)',
  city: 'Kota Anda',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Indonesia',
  // TODO: jam buka dari pemilik
  hours: [{ day: 'Pemesanan', time: 'Chat WhatsApp kapan saja' }],
} as const;
