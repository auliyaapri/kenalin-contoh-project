import {
  AjakanSection,
  ContohSection,
  JenisSection,
  LapanganSection,
} from '@/components/BerandaSections';
import { JsonLd } from '@/components/JsonLd';
import { StudioDenah } from '@/components/StudioDenah';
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
      <StudioDenah />
      <JenisSection />
      <LapanganSection />
      <ContohSection />
      <AjakanSection />
    </>
  );
}
