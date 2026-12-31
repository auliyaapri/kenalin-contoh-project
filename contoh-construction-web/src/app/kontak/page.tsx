import type { Metadata } from 'next';
import { ConsultBuilder } from '@/components/ConsultBuilder';
import { PageHeader } from '@/components/PageParts';
import { Contact, Faq } from '@/components/Sections';
import { site } from '@/data/site';
import { shareMetadata } from '@/lib/share';

export const metadata: Metadata = shareMetadata(
  'Kontak & Konsultasi Gratis | Contoh Construction',
  `Konsultasi gratis via WhatsApp, alamat kantor, dan peta lokasi Contoh Construction di ${site.area}.`,
  '/kontak',
  '/og/halaman-kontak.jpg',
);

export default function KontakPage() {
  return (
    <>
      <PageHeader
        eyebrow="Kontak"
        title="Konsultasi gratis"
        text="Isi kebutuhan Anda, pesan WhatsApp tersusun otomatis. Atau datang langsung ke kantor kami."
      />
      <ConsultBuilder />
      <Contact />
      <Faq />
    </>
  );
}
