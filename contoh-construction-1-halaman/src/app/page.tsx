import { Approach } from '@/components/Approach';
import { HeroSwitcher } from '@/components/HeroSwitcher';
import { WhatsAppIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { ProjectsBand } from '@/components/ProjectsBand';
import { ServicesSection } from '@/components/ServicesSection';
import { faqs } from '@/data/faq';
import { site } from '@/data/site';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage } from '@/lib/whatsapp';

function Faq() {
  return (
    <section id="faq" className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="reveal">
        <p className="eyebrow">FAQ</p>
        <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl xl:text-5xl">
          Pertanyaan yang sering ditanyakan
        </h2>
        <p className="mt-5 max-w-sm leading-relaxed text-muted">
          Belum menemukan jawabannya? Tanyakan langsung lewat WhatsApp.
        </p>
      </div>
      <div className="reveal divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 font-medium">
              {f.q}
              <span
                aria-hidden="true"
                className="faq-plus grid size-8 shrink-0 place-items-center rounded-full border border-foreground/25 text-lg leading-none transition-transform"
              >
                +
              </span>
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    { label: 'Kantor', value: site.office },
    { label: 'Jam kerja', value: site.hours },
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'WhatsApp', value: siteConfig.waDisplay, href: buildWhatsAppLink(generalMessage) },
  ];
  return (
    <section id="kontak" className="wrap pb-20 sm:pb-28">
      <div className="grid overflow-hidden rounded-[1.75rem] bg-accent-soft lg:grid-cols-2 lg:rounded-[2.25rem]">
        <div className="reveal p-6 sm:p-10 xl:p-14">
          <p className="eyebrow">Kontak</p>
          <h2 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl xl:text-5xl">
            Mari mulai dari secangkir obrolan
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-muted">
            Ceritakan rencana bangun atau renovasi Anda. Konsultasi dan survei lokasi gratis untuk area {site.area}.
          </p>
          <a
            href={buildWhatsAppLink(generalMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-13 items-center gap-3 rounded-full bg-wa px-7 font-medium text-white transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-5" />
            Chat WhatsApp
            <span className="sr-only"> (tab baru)</span>
          </a>
          <dl className="mt-10 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {rows.map((r) => (
              <div key={r.label}>
                <dt className="text-xs tracking-[0.14em] text-muted uppercase">{r.label}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed break-words">
                  {r.href ? (
                    <a
                      href={r.href}
                      {...(r.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="inline-flex min-h-11 items-center underline decoration-foreground/25 underline-offset-4 hover:decoration-accent"
                    >
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-h-80 lg:min-h-full">
          <iframe
            src={site.mapsEmbed}
            title="Peta lokasi kantor Contoh Construction (alamat dummy)"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="size-full min-h-80 border-0 grayscale-[35%]"
          />
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'GeneralContractor',
          name: siteConfig.name,
          description: siteConfig.description,
          url: siteConfig.url,
          telephone: `+${siteConfig.waNumber}`,
          image: new URL('/og.jpg', siteConfig.url).href,
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jl. Contoh Raya No. 1',
            addressLocality: 'Jakarta Selatan',
            postalCode: '12345',
            addressRegion: 'DKI Jakarta',
            addressCountry: 'ID',
          },
          email: site.email,
          openingHours: 'Mo-Sa 08:00-17:00',
          areaServed: site.areaDetail,
        }}
      />
      <HeroSwitcher />
      <Approach />
      <ProjectsBand />
      <ServicesSection />
      <Faq />
      <Contact />
    </>
  );
}
