# Foto latar lebar untuk pembuka Beranda, dari katalog.txt yang sama (Unsplash).
# Jalankan dari folder project: python scripts/contoh-assets/latar.py
import io, os, urllib.request
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

LATAR = ['rumah-dua-lantai-kolam', 'pembesian-lantai', 'ruang-keluarga-abu', 'kantor-fasad-lipat', 'gazebo-lampu']
baris = [[x.strip() for x in b.split('|')] for b in open('scripts/contoh-assets/katalog.txt', encoding='utf8') if b.strip() and b[0] != '#']
foto = {k[1]: k[3].split()[0] for k in baris}


def olah(slug):
    with urllib.request.urlopen(f'https://images.unsplash.com/photo-{foto[slug]}?w=2400&q=82&fm=jpg', timeout=60) as r:
        im = Image.open(io.BytesIO(r.read())).convert('RGB')
    im.save(f'public/latar/{slug}.webp', quality=70, method=6)
    print(slug, im.size, os.path.getsize(f'public/latar/{slug}.webp') // 1024, 'KB')


os.makedirs('public/latar', exist_ok=True)
with ThreadPoolExecutor(5) as ex:
    list(ex.map(olah, LATAR))
