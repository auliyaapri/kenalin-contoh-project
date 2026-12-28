import { getCategory, type Product } from '@/data/products';
import { siteConfig } from './config';

// Satu-satunya pembuat link WhatsApp; semua tombol WA memakai fungsi ini
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.waNumber}?text=${encodeURIComponent(message)}`;
}

export const generalMessage = `Halo ${siteConfig.name}, saya ingin konsultasi soal pekerjaan bangunan.`;

/** Link share: tampil sebagai kartu bergambar di WhatsApp, lalu membuka pekerjaannya di halaman Proyek */
export const productUrl = (slug: string) => new URL(`/p/${slug}/`, siteConfig.url).href;

export const productMessage = (p: Product) =>
  [
    `Halo ${siteConfig.name}, saya mau pekerjaan seperti ini:`,
    `${p.name} (${getCategory(p.category).name})`,
    'Boleh dibantu perkiraan biayanya?',
    '',
    productUrl(p.slug),
  ].join('\n');

export const listMessage = (list: readonly Product[]) =>
  [
    `Halo ${siteConfig.name}, saya menyimpan beberapa contoh dari website:`,
    ...list.map((p, i) => `${i + 1}. ${p.name}\n${productUrl(p.slug)}`),
    '',
    'Boleh dibantu perkiraan biayanya?',
  ].join('\n');
