import type { Metadata } from 'next';
import { siteConfig } from './config';

/** Metadata halaman + kartu preview saat link dikirim di WhatsApp. Gambar dibuat scripts/contoh-assets/og.py */
export function shareMetadata(
  title: string,
  description: string,
  path: string,
  image: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'id_ID',
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: [{ url: image, width: 1200, height: 630, type: 'image/jpeg', alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
