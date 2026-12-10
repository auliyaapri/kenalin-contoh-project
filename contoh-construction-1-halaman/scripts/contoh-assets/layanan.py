# Unduh foto Unsplash untuk galeri modal layanan -> public/images/layanan/<id>/NN.webp (+ -thumb).
# Jalankan: python scripts/contoh-assets/layanan.py [--sheet]   (cache di scripts/contoh-assets/cache-layanan/)
import os, sys, urllib.request
from PIL import Image, ImageOps
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CACHE = os.path.join(ROOT, 'scripts', 'contoh-assets', 'cache-layanan')
OUT = os.path.join(ROOT, 'public', 'images', 'layanan')
PICK = {
  'bangun-rumah': ['1587582423116-ec07293f0395','1508450859948-4e04fabaa4ea','1504307651254-35680f356dfd','1785585508871-ba4cf66d6728','1605276374104-dee2a0ed3cd6','1503387762-592deb58ef4e'],
  'renovasi': ['1517581177682-a085bb7ffb15','1768839725085-829e6ac7ac26','1505798577917-a65157d3320a','1772442198624-4fc4d7281e89','1599619585752-c3edb42a414c','1786053538161-501fbdd89629'],
  'interior': ['1724582586458-a51791349977','1600121848594-d8644e57abab','1589834390005-5d4fb9bf3d32','1599696848652-f0ff23bc911f','1564078516393-cf04bd966897','1646987916641-1f3c8992daa2'],
  'taman': ['1636301587190-88cbb412fea0','1606485555787-4f97e700eff3','1586519822803-a53728428437','1777316855507-9dcbddbe364e','1767610077733-dfe810cc5308','1660361339525-643f7d6eed6b'],
  'material': ['1585750629386-33bdc1431574','1629608564457-5d74829a9e14','1559322575-2f4e66131d55','1629608444154-6d052691632f','1627882206813-8c1ffd86efec','1637056930633-b862109dbdbe'],
}
os.makedirs(CACHE, exist_ok=True)
sheet = '--sheet' in sys.argv
tiles = []
for svc, ids in PICK.items():
    d = os.path.join(OUT, svc); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    for n, pid in enumerate(ids, 1):
        c = os.path.join(CACHE, pid + '.jpg')
        if not os.path.exists(c):
            urllib.request.urlretrieve(f'https://images.unsplash.com/photo-{pid}?w=1600&q=80&fm=jpg', c)
        im = ImageOps.exif_transpose(Image.open(c)).convert('RGB')
        big = ImageOps.fit(im, (1440, 1080)) if True else im
        big.save(os.path.join(d, f'{n:02d}.webp'), quality=78)
        ImageOps.fit(im, (400, 300)).save(os.path.join(d, f'{n:02d}-thumb.webp'), quality=70)
        tiles.append((f'{svc}/{n:02d}', im))
if sheet:
    from PIL import ImageDraw
    W, H, C = 240, 180, 6
    S = Image.new('RGB', (W*C, (H+14)*((len(tiles)+C-1)//C)), 'white'); dr = ImageDraw.Draw(S)
    for i, (lab, im) in enumerate(tiles):
        x, y = i % C * W, i // C * (H+14); S.paste(ImageOps.fit(im, (W-4, H)), (x, y)); dr.text((x+2, y+H+1), lab, fill='black')
    S.save(sys.argv[-1])
print('ok', len(tiles))
