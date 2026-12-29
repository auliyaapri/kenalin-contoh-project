import {
  AjakanSection,
  BuktiSection,
  KategoriBerjalan,
  PilihSection,
  PilihanSection,
  PondasiSection,
  TentangSection,
} from '@/components/BerandaSections';
import { HeroFoto } from '@/components/HeroFoto';
import { JsonLd } from '@/components/JsonLd';
import { RumahTigaD } from '@/components/RumahTigaD';
import { siteConfig } from '@/lib/config';

export default function BerandaPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'GeneralContractor',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          image: `${siteConfig.url}/og.jpg`,
          telephone: `+${siteConfig.waNumber}`,
          email: siteConfig.email,
          address: {
            '@type': 'PostalAddress',
            streetAddress: siteConfig.address,
            addressLocality: siteConfig.city,
            addressCountry: 'ID',
          },
        }}
      />
      <HeroFoto />
      <RumahTigaD />
      <TentangSection />
      <KategoriBerjalan />
      <PilihSection />
      <BuktiSection />
      <PilihanSection />
      <PondasiSection />
      <AjakanSection />
    </>
  );
}
