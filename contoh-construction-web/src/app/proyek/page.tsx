import type { Metadata } from 'next';
import { CtaBand, PageHeader } from '@/components/PageParts';
import { Projects } from '@/components/Projects';
import { projects } from '@/data/projects';
import { site } from '@/data/site';
import { shareMetadata } from '@/lib/share';

export const metadata: Metadata = shareMetadata(
  'Galeri Proyek & Progress | Contoh Construction',
  `Portofolio proyek Contoh Construction di ${site.area}: foto, video, dan update progress pembangunan.`,
  '/proyek',
  '/og/halaman-proyek.jpg',
);

const cover = (slug: string) => projects.find((p) => p.slug === slug)?.cover.src;

export default function ProyekPage() {
  return (
    <>
      <PageHeader
        eyebrow="Galeri"
        title="Proyek & progress kami"
        text="Foto dan update progress dari proyek yang sudah dan sedang kami kerjakan."
        image={cover('interior-ruang-keluarga')}
      />
      <Projects />
      <CtaBand title="Mau rumah seperti ini?" />
    </>
  );
}
