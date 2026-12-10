import Image from 'next/image';
import { Approach } from '@/components/Approach';
import { WhatsAppIcon } from '@/components/icons';
import { JsonLd } from '@/components/JsonLd';
import { ProjectsBand } from '@/components/ProjectsBand';
import { faqs } from '@/data/faq';
import { projects } from '@/data/projects';
import { services } from '@/data/services';
import { site } from '@/data/site';
import { siteConfig } from '@/lib/config';
import { buildWhatsAppLink, generalMessage, serviceMessage } from '@/lib/whatsapp';

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);

function Hero() {
  const mini = ['rumah-modern-minimalis', 'interior-ruang-keluarga'] as const;
  const miniList = mini
    .map((slug) => projects.find((p) => p.slug === slug)!)
    .map((p) => ({ p, img: p.images[p.slug === 'rumah-modern-minimalis' ? 2 : 0] ?? p.cover }));

  return (
    <section id="beranda">
      <div className="relative isolate overflow-hidden bg-night">
        <Image
          src="/images/proyek/rumah-modern-minimalis/02.webp"
          alt="Rumah modern dua lantai dengan kaca besar saat senja"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/70 via-black/35 to-black/5" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />

        <div className="wrap flex min-h-[calc(100svh-4.5rem)] flex-col justify-between gap-12 py-10 text-white sm:py-14 lg:min-h-[40rem]">
          <div className="max-w-2xl pt-6 sm:pt-10">
            <h1 className="animate-in font-display text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-6xl xl:text-7xl">
              Rumah yang dibangun untuk ditinggali, bukan sekadar dilihat
            </h1>
            <p
              className="animate-in mt-6 max-w-md text-base leading-relaxed text-white/80 sm:text-lg"
              style={{ '--delay': '120ms' } as React.CSSProperties}
            >
              Kami merancang dan membangun hunian modern di {site.area}, menyesuaikan gaya hidup dan budget Anda.
            </p>
            <div className="animate-in mt-8 flex flex-wrap gap-3" style={{ '--delay': '220ms' } as React.CSSProperties}>
              <a
                href="#proyek"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-accent px-6 text-sm font-medium text-accent-ink transition hover:brightness-110"
              >
                Lihat proyek <Arrow />
              </a>
              <a
                href={buildWhatsAppLink(generalMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 text-sm font-medium backdrop-blur-sm transition hover:bg-white hover:text-night"
              >
                Konsultasi gratis
                <span className="sr-only"> lewat WhatsApp (tab baru)</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <ul className="flex max-w-md flex-wrap gap-2" aria-label="Layanan kami">
              {services.map((s) => (
                <li key={s.id}>
                  <a
                    href="#layanan"
                    className="inline-flex min-h-9 items-center rounded-full bg-white/15 px-4 text-xs font-medium backdrop-blur-md transition hover:bg-white/30 sm:text-sm"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="grid gap-3 sm:grid-cols-2 lg:w-[30rem] xl:w-[34rem]">
              {miniList.map(({ p, img }) => (
                <a
                  key={p.slug}
                  href={`#proyek-${p.slug}`}
                  aria-label={`Lihat detail ${p.name}`}
                  className="lift flex items-center gap-4 rounded-2xl bg-background p-2.5 pr-4 text-foreground"
                >
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                    <Image src={img.thumb} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm leading-snug font-semibold">{p.name}</span>
                    <span className="mt-2 block text-xs text-muted">{p.location}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="layanan" className="wrap py-20 sm:py-28">
      <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="eyebrow">Layanan</p>
          <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl xl:text-5xl">
            Satu tim untuk seluruh kebutuhan rumah Anda
          </h2>
        </div>
        <p className="max-w-sm leading-relaxed text-muted">
          Free konsultasi, free survei lokasi, dan RAB transparan untuk setiap layanan.
        </p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:grid-cols-5" data-stagger>
        {services.map((s, i) => (
          <li key={s.id} className="reveal flex flex-col rounded-[1.5rem] bg-surface p-6">
            <span className="text-sm text-muted tabular-nums">0{i + 1}</span>
            <h3 className="mt-8 font-display text-xl font-semibold">{s.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
            <ul className="mt-5 space-y-1.5 text-sm">
              {s.points.map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  {pt}
                </li>
              ))}
            </ul>
            <a
              href={buildWhatsAppLink(serviceMessage(s.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto flex min-h-11 items-center justify-between pt-6 text-sm font-medium text-accent hover:underline"
            >
              Tanya layanan ini <Arrow />
              <span className="sr-only"> lewat WhatsApp (tab baru)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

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
                      className="underline decoration-foreground/25 underline-offset-4 hover:decoration-accent"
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
      <Hero />
      <Approach />
      <ProjectsBand />
      <Services />
      <Faq />
      <Contact />
    </>
  );
}
