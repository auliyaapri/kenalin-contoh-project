// Halaman share per proyek: /p/<slug>. Isinya data kartu preview WhatsApp (WhatsApp tidak membaca bagian #... di link),
// lalu pengunjung langsung diarahkan ke pop-up proyeknya di halaman Proyek.
import type { Metadata } from 'next';
import { projects, workTypeLabel } from '@/data/projects';
import { siteConfig } from '@/lib/config';
import { shareMetadata } from '@/lib/share';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

const find = async ({ params }: Props) => {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug)!;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await find(props);
  const info = [workTypeLabel[p.workType], p.location].filter(Boolean).join(', ');
  return {
    ...shareMetadata(
      `${p.name} | ${siteConfig.name}`,
      p.scope ? `${info}. ${p.scope}` : info,
      `/p/${p.slug}`,
      `/og/${p.slug}.jpg`,
    ),
    robots: { index: false, follow: true },
  };
}

export default async function ProjectSharePage(props: Props) {
  const p = await find(props);
  const target = `/proyek#proyek-${p.slug}`;
  return (
    <div className="mx-auto grid w-full max-w-3xl flex-1 place-content-center px-4 py-32 text-center">
      <meta httpEquiv="refresh" content={`0;url=${target}`} />
      <h1 className="font-display text-3xl font-black break-words">{p.name}</h1>
      <a
        href={target}
        className="mt-4 inline-flex min-h-11 items-center justify-center font-semibold text-accent-text underline"
      >
        Lihat proyek
      </a>
    </div>
  );
}
