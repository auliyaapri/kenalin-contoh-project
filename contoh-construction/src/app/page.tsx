import {
  AjakanSection,
  BuktiSection,
  PondasiSection,
  PilihanSection,
} from '@/components/BerandaSections';
import { HeroRumah } from '@/components/HeroRumah';
import { JsonLd } from '@/components/JsonLd';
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
      <HeroRumah />
      <BuktiSection />
      <PilihanSection />
      <PondasiSection />
      <AjakanSection />
    </>
  );
}
