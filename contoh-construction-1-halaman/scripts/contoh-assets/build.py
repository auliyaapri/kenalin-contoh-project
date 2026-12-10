# Website CONTOH: semua foto dari Unsplash (lisensi gratis, boleh komersial), diunduh SEKALI sebagai file
# ke public/images/... Data proyek & katalog DUMMY (nama, lokasi, tanggal karangan).
# Jalankan dari folder project:  python scripts/contoh-assets/build.py
import os, shutil, urllib.request
from PIL import Image

U = 'https://images.unsplash.com/photo-{}?w=1800&q=80&fm=jpg'
CACHE = 'scripts/contoh-assets/cache'

# slug, nama, jenis, lokasi, status, tahun, lingkup, featured, [(id, alt, kind)], progress [(tanggal, tahap, idx foto)]
P = [
 ('villa-tropis', 'Villa Tropis Dua Lantai', 'bangun-baru', 'Bogor', 'berjalan', 2026,
  'Pembangunan villa dua lantai dari pondasi, struktur, rangka atap, hingga finishing.', True,
  [('1593786267440-550458cc882a', 'Struktur villa dua lantai dengan perancah', 'progress'),
   ('1504307651254-35680f356dfd', 'Pemasangan besi dan bekisting lantai', 'progress'),
   ('1574757987642-5755f0839101', 'Pengecoran lantai dengan beton', 'progress'),
   ('1785585508871-ba4cf66d6728', 'Rangka atap kayu terpasang', 'progress'),
   ('1580587771525-78b9dba3b914', 'Contoh hasil akhir villa dengan kolam renang', 'render')],
  [('2026-05-12', 'Pekerjaan pondasi & sloof', 1), ('2026-06-20', 'Pengecoran lantai dua', 2),
   ('2026-08-03', 'Struktur dua lantai berdiri', 0), ('2026-09-15', 'Pemasangan rangka atap', 3)]),
 ('rumah-modern-minimalis', 'Rumah Modern Minimalis', 'bangun-baru', 'Depok', 'selesai', 2025,
  'Bangun rumah tinggal dua lantai bergaya modern dengan fasad kayu dan kaca lebar.', True,
  [('1721815693498-cc28507c0ba2', 'Fasad rumah modern dua lantai di malam hari', 'foto'),
   ('1748063578185-3d68121b11ff', 'Rumah modern dengan kaca lebar dan teras', 'foto'),
   ('1613977257363-707ba9348227', 'Tampak samping rumah modern dua lantai', 'foto')], []),
 ('rumah-tropis-satu-lantai', 'Rumah Tropis Satu Lantai', 'bangun-baru', 'Tangerang', 'selesai', 2024,
  'Rumah satu lantai dengan atap datar, taman depan, dan bukaan besar untuk sirkulasi udara.', True,
  [('1628744448840-55bdb2497bd4', 'Rumah tropis satu lantai dengan aksen kayu', 'foto'),
   ('1706808849777-96e0d7be3bb7', 'Teras dan halaman rumah tropis', 'foto'),
   ('1706808849780-7a04fbac83ef', 'Fasad samping rumah dengan taman', 'foto')], []),
 ('gedung-kantor', 'Gedung Kantor Lima Lantai', 'bangun-baru', 'Jakarta', 'berjalan', 2026,
  'Pekerjaan struktur gedung kantor lima lantai lengkap dengan fasad kaca.', False,
  [('1644221150167-fb4fafa7f411', 'Struktur gedung kantor dengan tower crane', 'progress'),
   ('1609867271967-a82f85c48531', 'Area kerja proyek gedung bertingkat', 'progress'),
   ('1543892607-04657ef3a279', 'Contoh fasad kaca gedung kantor', 'render')],
  [('2026-04-10', 'Pekerjaan pondasi tiang pancang', 1), ('2026-08-22', 'Struktur lantai 1–5', 0)]),
 ('renovasi-rumah-total', 'Renovasi Rumah Total', 'renovasi', 'Bekasi', 'selesai', 2025,
  'Bongkar sebagian, perbaikan struktur, plester ulang, dan pengecatan seluruh rumah.', True,
  [('1634586648651-f1fb9ec10d90', 'Ruangan rumah saat proses pembongkaran', 'progress'),
   ('1731168273756-e02cae42265b', 'Tukang memasang dinding baru', 'progress'),
   ('1786204697642-328c597b6f05', 'Pengecatan plafon setelah renovasi', 'progress'),
   ('1554995207-c18c203602cb', 'Ruang keluarga setelah renovasi selesai', 'foto')],
  [('2025-03-04', 'Pembongkaran', 0), ('2025-03-28', 'Pasang dinding baru', 1), ('2025-04-30', 'Finishing & pengecatan', 2)]),
 ('renovasi-dapur', 'Renovasi Dapur Terbuka', 'renovasi', 'Bogor', 'selesai', 2025,
  'Membongkar dapur lama menjadi dapur terbuka dengan island dan kabinet baru.', False,
  [('1769326541248-5e09a8ace25b', 'Dapur terbuka hasil renovasi dengan island', 'foto'),
   ('1618832515490-e181c4794a45', 'Dapur saat proses renovasi', 'progress'),
   ('1502005097973-6a7082348e28', 'Detail kabinet dapur baru', 'foto')], []),
 ('interior-ruang-keluarga', 'Interior Ruang Keluarga', 'interior', 'Jakarta', 'selesai', 2026,
  'Desain dan pengerjaan interior ruang keluarga: plafon drop ceiling, backdrop TV, dan pencahayaan.', True,
  [('1724582586529-62622e50c0b3', 'Ruang keluarga modern dengan sofa abu-abu', 'foto'),
   ('1663811397219-c572550dffc5', 'Backdrop TV gelap dengan rak lampu', 'foto'),
   ('1616137422495-1e9e46e2aa77', 'Ruang keluarga hangat dengan jendela besar', 'foto')], []),
 ('kitchen-set-modern', 'Kitchen Set Modern', 'interior', 'Tangerang Selatan', 'selesai', 2025,
  'Kitchen set custom dengan kabinet tinggi, island, dan lampu LED di bawah kabinet.', True,
  [('1663811396777-05505d999151', 'Kitchen set hitam dengan lampu LED', 'foto'),
   ('1512916194211-3f2b7f5f7de3', 'Kitchen set kayu dengan island hitam', 'foto'),
   ('1759147960461-b74a7e9a75d4', 'Kitchen set dengan rak display kayu', 'foto')], []),
 ('gazebo-taman', 'Gazebo & Taman Belakang', 'taman', 'Bogor', 'selesai', 2024,
  'Pembuatan gazebo kayu dan penataan taman belakang rumah.', False,
  [('1675328658569-18baaaae3aca', 'Gazebo kayu di taman dengan jalan setapak', 'foto'),
   ('1700373857722-f8719b13722c', 'Gazebo kayu di tengah taman hijau', 'foto')], []),
]
CATALOG = {
 'bata-merah': ('1520758594221-872948699332', 960),
 'readymix': ('1705382063926-e26ac23ecf4e', 960),
 'granit-marmer': ('1706629503586-2731f65587ae', 960),
 'bongkaran': ('1677588508537-5106322c2d40', 960),
}
EXTRA = {'tim-kerja': '1541888946425-d81bb19240f5', 'tim-lapangan': '1589939705384-5185137a7f0f'}


def fetch(pid):
    os.makedirs(CACHE, exist_ok=True)
    c = f'{CACHE}/{pid}.jpg'
    if not os.path.exists(c):
        req = urllib.request.Request(U.format(pid), headers={'User-Agent': 'Mozilla/5.0'})
        open(c, 'wb').write(urllib.request.urlopen(req, timeout=60).read())
    return Image.open(c).convert('RGB')


def save(im, path, w, q=76):
    im = im.copy()
    im.thumbnail((w, w), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, 'WEBP', quality=q, method=6)
    return im.size


def q(s):
    return "'" + s.replace("'", "\\'") + "'"


def main():
    for d in ('public/images', 'public/reels', 'public/posters', 'public/brand'):
        shutil.rmtree(d, ignore_errors=True)
    out = []
    for slug, name, wt, loc, st, yr, scope, feat, imgs, prog in P:
        L = []
        for n, (pid, alt, kind) in enumerate(imgs, 1):
            im = fetch(pid)
            w, h = save(im, f'public/images/proyek/{slug}/{n:02}.webp', 1600)
            save(im, f'public/images/proyek/{slug}/{n:02}-thumb.webp', 480, 70)
            L.append((n, alt, w, h, kind))
        out.append((slug, name, wt, loc, st, yr, scope, feat, L, prog))
    for name, (pid, w) in CATALOG.items():
        save(fetch(pid), f'public/images/katalog/{name}.webp', w)
    for name, pid in EXTRA.items():
        save(fetch(pid), f'public/images/{name}.webp', 1600)

    sizes = {n: Image.open(f'public/images/katalog/{n}.webp').size for n in CATALOG}
    rows = []
    for slug, name, wt, loc, st, yr, scope, feat, L, prog in out:
        imgs = ',\n'.join(f"      img({q(slug)}, '{n:02}', {q(alt)}, {w}, {h}, '{k}')" for n, alt, w, h, k in L)
        pr = ''
        if prog:
            pr = '\n    progress: [\n' + ''.join(
                f"      {{ date: '{d}', stage: {q(s)}, images: [img({q(slug)}, '{i + 1:02}', {q(L[i][1])}, {L[i][2]}, {L[i][3]}, '{L[i][4]}')] }},\n"
                for d, s, i in prog) + '    ],'
        cover = L[0]
        rows.append(f"""  {{
    slug: {q(slug)},
    name: {q(name)},
    workType: '{wt}',
    location: {q(loc)},
    status: '{st}',
    year: {yr},
    scope: {q(scope)},
    cover: img({q(slug)}, '{cover[0]:02}', {q(cover[1])}, {cover[2]}, {cover[3]}, '{cover[4]}'),
    images: [
{imgs},
    ],{pr}
    featured: {'true' if feat else 'false'},
    sourcePosts: [],
  }},""")
    p = 'src/data/projects.ts'
    s = open(p, encoding='utf-8').read()
    tail = s[s.index('// Urut tahun pengerjaan'):]
    open(p, 'w', encoding='utf-8').write(f"""// Portofolio DUMMY untuk website contoh (nama, lokasi, tahun karangan).
// Foto: Unsplash (lisensi gratis), diunduh oleh scripts/contoh-assets/build.py ke public/images/proyek/<slug>/.
import type {{ Project, ProjectImage }} from './types';

function img(
  slug: string,
  name: string,
  alt: string,
  width: number,
  height: number,
  kind: ProjectImage['kind'] = 'foto',
): ProjectImage {{
  const base = `/images/proyek/${{slug}}/${{name}}`;
  return {{ src: `${{base}}.webp`, thumb: `${{base}}-thumb.webp`, alt, width, height, kind }};
}}

const list: Project[] = [
{chr(10).join(rows)}
];

{tail}""")
    print('proyek', len(out), 'katalog', sizes)


if __name__ == '__main__':
    main()
