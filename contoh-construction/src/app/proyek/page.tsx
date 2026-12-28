import { ProductCatalog } from '@/components/ProductCatalog';
import { SectionHeading } from '@/components/SectionHeading';
import { products } from '@/data/products';
import { metaHalaman } from '@/lib/meta';

export const metadata = metaHalaman(
  'Contoh Pekerjaan',
  `${products.length} contoh pekerjaan konstruksi: rumah tinggal, gedung, renovasi, interior, taman, dan struktur.`,
  '/proyek/',
);

export default function ProyekPage() {
  return (
    <section
      aria-labelledby="judul-proyek"
      className="wrap pt-[clamp(2rem,5vw,4rem)] pb-[clamp(3.5rem,8vw,7rem)]"
    >
      <SectionHeading
        as="h1"
        id="judul-proyek"
        title={`${products.length} contoh pekerjaan`}
        description="Simpan yang mendekati keinginan Anda, lalu kirim daftarnya lewat WhatsApp."
      />
      <div className="mt-8">
        <ProductCatalog />
      </div>
    </section>
  );
}
