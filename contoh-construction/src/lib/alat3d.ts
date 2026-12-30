// Alat dasar 3D: bahan bangunan (tekstur digambar di kanvas), bentuk sederhana, dan panggung yang bisa diputar.
// Dipakai oleh rumah di Beranda (denah3d.ts). Satuan meter.
import {
  Box3,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  Quaternion,
  RepeatWrapping,
  Scene,
  Shape,
  Sphere,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

type Gambar = (x: CanvasRenderingContext2D, n: number, acak: () => number) => void;

/** Tekstur persegi yang bisa diulang; `meter` = panjang sisi tekstur di dunia nyata */
function tekstur(meter: number, gambar: Gambar, n = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = n;
  let s = 11;
  gambar(c.getContext('2d')!, n, () => (s = (s * 16807) % 2147483647) / 2147483647);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(1 / meter, 1 / meter);
  t.anisotropy = 8;
  return t;
}

const bintik =
  (dasar: string, titik: [string, number, number][]): Gambar =>
  (x, n, acak) => {
    x.fillStyle = dasar;
    x.fillRect(0, 0, n, n);
    for (const [warna, jumlah, besar] of titik) {
      x.fillStyle = warna;
      for (let i = 0; i < jumlah; i++) {
        x.beginPath();
        x.arc(acak() * n, acak() * n, besar * (0.4 + acak()), 0, 7);
        x.fill();
      }
    }
  };

/** Pasangan bata: baris selang-seling dengan siar */
const pasangan =
  (siar: string, warna: string[], kolom: number, baris: number, celah: number): Gambar =>
  (x, n, acak) => {
    x.fillStyle = siar;
    x.fillRect(0, 0, n, n);
    const w = n / kolom;
    const h = n / baris;
    for (let b = 0; b < baris; b++)
      for (let k = -1; k < kolom; k++) {
        x.fillStyle = warna[Math.floor(acak() * warna.length)]!;
        // Bata yang terpotong di tepi digambar dua kali dengan warna sama supaya sambungannya rapi
        const px = k * w + (b % 2 ? w / 2 : 0);
        if (k === -1 && !(b % 2)) continue;
        x.fillRect(px + celah / 2, b * h + celah / 2, w - celah, h - celah);
        if (k === -1) x.fillRect(px + n + celah / 2, b * h + celah / 2, w - celah, h - celah);
      }
    x.fillStyle = 'rgba(0,0,0,.05)';
    for (let i = 0; i < 500; i++) x.fillRect(acak() * n, acak() * n, 3, 3);
  };

const serat =
  (dasar: string, garis: string): Gambar =>
  (x, n, acak) => {
    x.fillStyle = dasar;
    x.fillRect(0, 0, n, n);
    x.strokeStyle = garis;
    for (let i = 0; i < 90; i++) {
      x.globalAlpha = 0.08 + acak() * 0.25;
      x.lineWidth = 0.6 + acak() * 3;
      const y = acak() * n;
      const f = acak() * 6.28;
      x.beginPath();
      for (let j = 0; j <= n; j += 16) x.lineTo(j, y + 5 * Math.sin((j / n) * 6.283 + f));
      x.stroke();
    }
    x.globalAlpha = 1;
  };

const ubin =
  (warna: string, nat: string, urat = ''): Gambar =>
  (x, n, acak) => {
    x.fillStyle = warna;
    x.fillRect(0, 0, n, n);
    if (urat) {
      x.strokeStyle = urat;
      for (let i = 0; i < 7; i++) {
        x.lineWidth = 1 + acak() * 3;
        x.globalAlpha = 0.25 + acak() * 0.4;
        x.beginPath();
        let [px, py] = [acak() * n, 0];
        x.moveTo(px, py);
        while (py < n) x.lineTo((px += (acak() - 0.42) * 60), (py += 20 + acak() * 40));
        x.stroke();
      }
      x.globalAlpha = 1;
    }
    x.strokeStyle = nat;
    x.lineWidth = 5;
    x.strokeRect(0, 0, n, n);
  };

const genteng: Gambar = (x, n) => {
  const [kolom, baris] = [5, 4];
  const w = n / kolom;
  const h = n / baris;
  for (let b = 0; b < baris; b++) {
    for (let k = 0; k < kolom; k++) {
      const g = x.createLinearGradient(k * w, 0, (k + 1) * w, 0);
      const c = ['#99604a', '#a56a52', '#8f5843', '#ab725a'][(b * 3 + k * 5) % 4]!;
      g.addColorStop(0, '#63392a');
      g.addColorStop(0.18, c);
      g.addColorStop(0.55, '#bd8a72');
      g.addColorStop(1, c);
      x.fillStyle = g;
      x.fillRect(k * w, b * h, w, h);
    }
    const g = x.createLinearGradient(0, b * h, 0, (b + 1) * h);
    g.addColorStop(0, 'rgba(40,12,4,.55)');
    g.addColorStop(0.22, 'rgba(40,12,4,0)');
    x.fillStyle = g;
    x.fillRect(0, b * h, n, h);
  }
};

const daftarBahan = {
  beton: () => ({
    map: tekstur(
      2,
      bintik('#aaa8a2', [
        ['rgba(255,255,255,.05)', 240, 16],
        ['rgba(60,58,54,.035)', 260, 14],
        ['rgba(60,58,54,.28)', 500, 1.3],
      ]),
    ),
  }),
  batako: () => ({
    map: tekstur(1.6, pasangan('#cfcbc3', ['#96938d', '#8b8882', '#a19e97', '#918e87'], 4, 8, 7)),
  }),
  bata: () => ({
    map: tekstur(1, pasangan('#c9beb0', ['#a34d32', '#b25a3c', '#96452d', '#ad5437'], 4, 12, 7)),
  }),
  bataSatuan: () => ({ color: '#a5533a' }),
  hebel: () => ({
    map: tekstur(1.8, pasangan('#b9b6ae', ['#e9e7e1', '#e2dfd8', '#eeece7'], 3, 9, 4)),
  }),
  batu: () => ({ color: '#7f7b75', flatShading: true }),
  batuTua: () => ({ color: '#5f5b56', flatShading: true }),
  batuTerang: () => ({ color: '#a39c90', flatShading: true }),
  tanah: () => ({
    map: tekstur(
      2.4,
      bintik('#7a624e', [
        ['rgba(40,24,12,.08)', 420, 14],
        ['rgba(190,150,110,.20)', 300, 7],
        ['rgba(35,20,10,.35)', 500, 2],
      ]),
    ),
  }),
  galian: () => ({ color: '#4c3524' }),
  pasir: () => ({
    map: tekstur(
      2,
      bintik('#d8bd8b', [
        ['rgba(140,105,60,.25)', 900, 2],
        ['rgba(255,245,215,.3)', 500, 2],
      ]),
    ),
  }),
  rumput: () => ({
    map: tekstur(
      3,
      bintik('#87916b', [
        ['rgba(60,84,36,.09)', 520, 14],
        ['rgba(178,192,112,.13)', 420, 8],
        ['rgba(50,70,30,.25)', 700, 2],
      ]),
    ),
  }),
  daun: () => ({ color: '#667750', flatShading: true }),
  daunMuda: () => ({ color: '#8a9a66', flatShading: true }),
  kayu: () => ({ map: tekstur(1.2, serat('#b98452', '#6d421f')) }),
  kayuTua: () => ({ map: tekstur(1.2, serat('#70462a', '#331a0b')) }),
  kayuTerang: () => ({ map: tekstur(1.2, serat('#dfbd8c', '#a87740')) }),
  papan: () => ({ map: tekstur(1.2, serat('#cfa267', '#83562a')) }),
  besi: () => ({ color: '#6f4533', roughness: 0.6, metalness: 0.35 }),
  baja: () => ({ color: '#c3cad0', roughness: 0.32, metalness: 0.6 }),
  genteng: () => ({ map: tekstur(1.3, genteng), side: DoubleSide }),
  bubungan: () => ({ color: '#8f5843' }),
  gentengTua: () => ({ color: '#7d4a37' }),
  metal: () => ({ color: '#54636b', roughness: 0.4, metalness: 0.4, side: DoubleSide }),
  foil: () => ({ color: '#e3e7ea', roughness: 0.22, metalness: 0.75, side: DoubleSide }),
  plester: () => ({
    map: tekstur(
      2,
      bintik('#c4bfb5', [
        ['rgba(110,102,90,.035)', 380, 20],
        ['rgba(255,255,255,.06)', 300, 16],
      ]),
    ),
  }),
  aci: () => ({ color: '#dedad1' }),
  cat: () => ({ color: '#f6f1e7' }),
  catHangat: () => ({ color: '#dcbf98' }),
  catCokelat: () => ({ color: '#7a3b16' }),
  catHijau: () => ({ color: '#8d9d84' }),
  putih: () => ({ color: '#faf9f6', roughness: 0.55 }),
  porselen: () => ({ color: '#fdfdfc', roughness: 0.16 }),
  hitam: () => ({ color: '#25211f', roughness: 0.5 }),
  abu: () => ({ color: '#8f8b85' }),
  krem: () => ({ color: '#e8dcc6' }),
  kain: () => ({ color: '#a99682', roughness: 1 }),
  kainTua: () => ({ color: '#5a4a3f', roughness: 1 }),
  keramik: () => ({ map: tekstur(0.6, ubin('#efe9de', '#b9b0a2')), roughness: 0.3 }),
  granit: () => ({ map: tekstur(0.9, ubin('#e5e0d8', '#c9c2b7', '#a79a88')), roughness: 0.16 }),
  marmer: () => ({ map: tekstur(1.6, ubin('#f3f1ec', '#f3f1ec', '#b99a58')), roughness: 0.18 }),
  mosaik: () => ({ map: tekstur(0.16, ubin('#7f9a92', '#dfe6e1'), 128), roughness: 0.25 }),
  paving: () => ({
    map: tekstur(1, pasangan('#6f6a63', ['#a8a199', '#9b948b', '#b1aaa1'], 5, 10, 6)),
  }),
  batuAlam: () => ({
    map: tekstur(
      1,
      pasangan('#4b453e', ['#8c7d69', '#76695a', '#a2927a', '#655b50', '#93826a'], 3, 14, 5),
    ),
  }),
  kaca: () => ({
    color: '#a9c6cc',
    roughness: 0.06,
    metalness: 0.1,
    transparent: true,
    opacity: 0.42,
  }),
  jendela: () => ({ color: '#47606a', roughness: 0.08, metalness: 0.25, emissive: '#ffb75e' }),
  pipaPutih: () => ({ color: '#f1f0ec', roughness: 0.35 }),
  pipaBiru: () => ({ color: '#4f86b8', roughness: 0.4 }),
  pipaCokelat: () => ({ color: '#b4693a', roughness: 0.45 }),
  oranye: () => ({ color: '#d9742b', roughness: 0.55 }),
  potong: () => ({ color: '#ff7a1f', roughness: 0.7 }),
  bantal: () => ({ color: '#fbfaf6', roughness: 1 }),
  selimut: () => ({ color: '#2c7a58', roughness: 1 }),
  karpet: () => ({ color: '#cfd6c9', roughness: 1 }),
  surya: () => ({ color: '#1c2d44', roughness: 0.2, metalness: 0.4 }),
  kuning: () => ({ color: '#ffd873', roughness: 0.6 }),
  biru: () => ({ color: '#3f6f98', roughness: 0.6 }),
  air: () => ({ color: '#6fa9b8', roughness: 0.08, transparent: true, opacity: 0.75 }),
  lampu: () => ({ color: '#fff1cf', emissive: '#ffcf7d', emissiveIntensity: 1.6 }),
  krom: () => ({ color: '#d9dcde', roughness: 0.15, metalness: 0.85 }),
  lapisan: () => ({ color: '#3b4b52', roughness: 0.35 }),
} satisfies Record<string, () => ConstructorParameters<typeof MeshStandardMaterial>[0]>;

export type Bahan = keyof typeof daftarBahan;
const simpan = new Map<Bahan, MeshStandardMaterial>();
/** Bahan dibuat sekali lalu dipakai bersama */
export function bahan(b: Bahan) {
  let m = simpan.get(b);
  if (!m) {
    m = new MeshStandardMaterial({ roughness: 0.88, ...daftarBahan[b]() });
    if (b === 'jendela') m.emissiveIntensity = 0;
    simpan.set(b, m);
  }
  return m;
}

/** UV mengikuti ukuran nyata (meter), supaya bata dan ubin berukuran sama di semua bagian */
function uvNyata(g: BufferGeometry, tegak = false) {
  const p = g.attributes.position!;
  const n = g.attributes.normal!;
  const uv = g.attributes.uv!;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i), p.getY(i), p.getZ(i)];
    let a = x;
    let b = y;
    if (Math.abs(n.getX(i)) > 0.7) a = z;
    else if (Math.abs(n.getY(i)) > 0.7) b = z;
    if (tegak) [a, b] = [b, a];
    uv.setXY(i, a, b);
  }
}

/** Bahan empuk: kotaknya diberi sudut bulat */
const EMPUK: readonly string[] = ['kain', 'kainTua', 'selimut', 'bantal'];

export type T3 = [number, number, number];

/** Bentuk-bentuk dasar yang ditambahkan ke satu grup. Untuk kotak dan tabung, y adalah sisi BAWAH. */
export class Alat {
  constructor(public g: Group) {}

  tambah(geo: BufferGeometry, b: Bahan) {
    const m = new Mesh(geo, bahan(b));
    m.castShadow = b !== 'kaca' && b !== 'air';
    m.receiveShadow = true;
    this.g.add(m);
    return m;
  }
  kotak(w: number, h: number, d: number, x: number, y: number, z: number, b: Bahan) {
    const geo = EMPUK.includes(b)
      ? new RoundedBoxGeometry(w, h, d, 3, Math.min(0.09, Math.min(w, h, d) * 0.48))
      : new BoxGeometry(w, h, d);
    geo.translate(0, h / 2, 0);
    // Serat kayu searah sisi terpanjang
    uvNyata(geo, b.startsWith('kayu') && h > w && h > d);
    const m = this.tambah(geo, b);
    m.position.set(x, y, z);
    return m;
  }
  /** Pelat mendatar bersudut bulat, r = jari-jari sudutnya */
  pelatBulat(
    w: number,
    h: number,
    d: number,
    r: number,
    x: number,
    y: number,
    z: number,
    b: Bahan,
  ) {
    const [p, q] = [w / 2, d / 2];
    const s = new Shape();
    s.moveTo(-p + r, -q);
    s.lineTo(p - r, -q);
    s.absarc(p - r, -q + r, r, -Math.PI / 2, 0, false);
    s.lineTo(p, q - r);
    s.absarc(p - r, q - r, r, 0, Math.PI / 2, false);
    s.lineTo(-p + r, q);
    s.absarc(-p + r, q - r, r, Math.PI / 2, Math.PI, false);
    s.lineTo(-p, -q + r);
    s.absarc(-p + r, -q + r, r, Math.PI, Math.PI * 1.5, false);
    const geo = new ExtrudeGeometry(s, { depth: h, bevelEnabled: false, curveSegments: 16 });
    geo.rotateX(-Math.PI / 2);
    uvNyata(geo);
    const m = this.tambah(geo, b);
    m.position.set(x, y, z);
    return m;
  }
  tabung(r: number, h: number, x: number, y: number, z: number, b: Bahan, r2 = r, sisi = 28) {
    const geo = new CylinderGeometry(r2, r, h, sisi);
    geo.translate(0, h / 2, 0);
    const m = this.tambah(geo, b);
    m.position.set(x, y, z);
    return m;
  }
  /** Batang dari titik a ke b: besi, pipa, rangka */
  batang(a: T3, z: T3, r: number, b: Bahan, sisi = 8) {
    const [p, q] = [new Vector3(...a), new Vector3(...z)];
    const d = q.clone().sub(p);
    const m = this.tambah(new CylinderGeometry(r, r, d.length(), sisi), b);
    m.position.copy(p).addScaledVector(d, 0.5);
    m.quaternion.copy(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()));
    return m;
  }
  pipa(titik: T3[], r: number, b: Bahan) {
    titik.slice(1).forEach((t, i) => this.batang(titik[i]!, t, r, b, 18));
    for (const t of titik) this.bola(r * 1.25, ...t, b, 2);
  }
  /** Batu atau bola; detail 0 = bersudut */
  bola(r: number, x: number, y: number, z: number, b: Bahan, detail = 0, gepeng = 1) {
    const m = this.tambah(new IcosahedronGeometry(r, detail), b);
    m.position.set(x, y, z);
    m.scale.y = gepeng;
    if (!detail) m.rotation.set(x * 9, z * 7 + y * 5, x * 4 + z * 3);
    return m;
  }
  /** Bidang datar bersudut banyak (atap, plafon miring); `naik` = arah v tekstur */
  bidang(titik: T3[], b: Bahan) {
    const p = titik.map((t) => new Vector3(...t));
    const u = p[1]!.clone().sub(p[0]!).normalize();
    const n = u.clone().cross(p[2]!.clone().sub(p[0]!)).normalize();
    const v = n.clone().cross(u);
    const pos: number[] = [];
    const uv: number[] = [];
    for (let i = 1; i < p.length - 1; i++)
      for (const q of [p[0]!, p[i]!, p[i + 1]!]) {
        const d = q.clone().sub(p[0]!);
        pos.push(q.x, q.y, q.z);
        uv.push(d.dot(u), d.dot(v));
      }
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute('uv', new BufferAttribute(new Float32Array(uv), 2));
    geo.computeVertexNormals();
    return this.tambah(geo, b);
  }
  /** Rangka besi beton memanjang di sumbu x, y, atau z, lengkap dengan sengkang */
  tulangan(sumbu: 'x' | 'y' | 'z', panjang: number, s: number, dari: T3, jarak = 0.18) {
    const [x, y, z] = dari;
    const di = (t: number, a: number, b: number): T3 =>
      sumbu === 'x'
        ? [x + t, y + a, z + b]
        : sumbu === 'y'
          ? [x + a, y + t, z + b]
          : [x + a, y + b, z + t];
    const sudut = [
      [-s, -s],
      [s, -s],
      [s, s],
      [-s, s],
    ] as const;
    for (const [a, b] of sudut) this.batang(di(0, a, b), di(panjang, a, b), 0.016, 'besi', 6);
    for (let t = jarak / 2; t < panjang; t += jarak)
      sudut.forEach(([a, b], i) => {
        const [c, d] = sudut[(i + 1) % 4]!;
        this.batang(di(t, a, b), di(t, c, d), 0.009, 'besi', 5);
      });
  }
  grup(x = 0, y = 0, z = 0, putar = 0) {
    const g = new Group();
    g.position.set(x, y, z);
    g.rotation.y = putar;
    this.g.add(g);
    return new Alat(g);
  }
  tanaman(x: number, y: number, z: number, s = 1) {
    this.tabung(0.03 * s, 0.5 * s, x, y, z, 'kayuTua');
    for (const [a, b, c, r] of [
      [0, 0.75, 0, 0.36],
      [0.22, 0.55, 0.1, 0.26],
      [-0.2, 0.58, -0.08, 0.27],
      [0.02, 0.5, -0.22, 0.24],
    ] as const)
      this.bola(r * s, x + a * s, y + b * s, z + c * s, a > 0.1 ? 'daunMuda' : 'daun', 3);
  }
}

export function kosongkan(g: Group) {
  g.traverse((m) => m instanceof Mesh && m.geometry.dispose());
  g.clear();
}

/** Gabungkan semua mesh sebahan di dalam grup jadi satu, supaya jauh lebih ringan digambar */
export function satukan(g: Group, mesh: Mesh[]) {
  g.updateWorldMatrix(true, true);
  const balik = new Matrix4().copy(g.matrixWorld).invert();
  const kelompok = new Map<MeshStandardMaterial, { geo: BufferGeometry[]; bayang: boolean }>();
  for (const m of mesh) {
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    const letak = balik.clone().multiply(m.matrixWorld);
    geo.applyMatrix4(letak);
    // Mesh yang dicerminkan: urutan titik segitiganya dibalik supaya tetap menghadap keluar
    if (letak.determinant() < 0)
      for (const a of Object.values(geo.attributes) as BufferAttribute[]) {
        const n = a.itemSize;
        for (let i = 0; i < a.count; i += 3)
          for (let j = 0; j < n; j++) {
            const [p, q] = [(i + 1) * n + j, (i + 2) * n + j];
            [a.array[p], a.array[q]] = [a.array[q]!, a.array[p]!];
          }
      }
    const b = m.material as MeshStandardMaterial;
    const k = kelompok.get(b) ?? { geo: [], bayang: m.castShadow };
    k.geo.push(geo);
    kelompok.set(b, k);
    m.geometry.dispose();
    m.removeFromParent();
  }
  for (const [b, { geo, bayang }] of kelompok) {
    const m = new Mesh(mergeGeometries(geo), b);
    m.castShadow = bayang;
    m.receiveShadow = true;
    g.add(m);
    geo.forEach((x) => x.dispose());
  }
}
/** Semua mesh di dalam grup, sampai ke anak-anaknya */
export function semuaMesh(g: Group) {
  const isi: Mesh[] = [];
  g.traverse((m) => m instanceof Mesh && isi.push(m));
  return isi;
}

/** Ruang kosong (px) di tepi kanvas yang tertutup tulisan atau panel */
export type Tepi = { atas: number; kanan: number; bawah: number; kiri: number };

/** Kanvas 3D yang bisa diputar. Hanya digambar saat ada gerakan. */
export class Panggung {
  protected r: WebGLRenderer;
  protected scene = new Scene();
  protected cam = new PerspectiveCamera(28, 1, 0.5, 900);
  readonly isi = new Group();
  protected w = 1;
  protected h = 1;
  protected tepi: Tepi = { atas: 0, kanan: 0, bawah: 0, kiri: 0 };
  protected bola = new Sphere(new Vector3(), 3);
  private sudut: Vector3[] = [];
  protected kini = { az: 0, el: 0.4, jauh: 0, x: 0, y: 0, z: 0 };
  protected tuju = { az: 0.62, el: 0.42 };
  protected matahari = new DirectionalLight('#fff3df', 2.7);
  protected langit = new HemisphereLight('#ffffff', '#b9a68d', 1.9);
  protected diam: boolean;
  /** Kemiringan kamera paling rendah; negatif = boleh melihat dari bawah */
  elMin = 0.06;
  private raf = 0;
  private lalu = 0;
  private lambat = 0;

  constructor(
    canvas: HTMLCanvasElement,
    protected berubah: () => void = () => {},
  ) {
    this.diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = (this.r = new WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    }));
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.toneMapping = NeutralToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    const l = this.matahari;
    l.castShadow = true;
    l.shadow.mapSize.set(2048, 2048);
    l.shadow.radius = 4;
    l.shadow.bias = -0.0004;
    l.shadow.normalBias = 0.03;
    this.scene.add(this.isi, this.langit, l, l.target);
    if (this.diam) Object.assign(this.kini, this.tuju);
  }

  /** Hitung ulang jarak kamera dan bayangan; `bagian` = kotak-kotak yang harus terlihat utuh */
  pas(...bagian: Box3[]) {
    if (!bagian.length) bagian = [new Box3().setFromObject(this.isi)];
    const kotak = bagian.reduce((a, b) => a.union(b), new Box3());
    this.sudut = bagian.flatMap(({ min, max }) =>
      [min.x, max.x].flatMap((x) =>
        [min.y, max.y].flatMap((y) => [min.z, max.z].map((z) => new Vector3(x, y, z))),
      ),
    );
    kotak.getBoundingSphere(this.bola);
    const R = this.bola.radius;
    const c = this.bola.center;
    const l = this.matahari;
    l.position.set(c.x - R * 1.5, c.y + R * 2.4, c.z + R * 1.9);
    l.target.position.copy(c);
    Object.assign(l.shadow.camera, {
      left: -R * 1.3,
      right: R * 1.3,
      top: R * 1.3,
      bottom: -R * 1.3,
    });
    Object.assign(l.shadow.camera, { near: 0.1, far: R * 7 });
    l.shadow.camera.updateProjectionMatrix();
    this.jalan();
  }

  ukuran(w: number, h: number, tepi: Partial<Tepi> = {}) {
    if (w !== this.w || h !== this.h) this.r.setSize(w, h, false);
    [this.w, this.h] = [w, h];
    this.tepi = { atas: 0, kanan: 0, bawah: 0, kiri: 0, ...tepi };
    this.gambar();
    this.jalan();
  }
  putar(az: number, el = 0) {
    this.tuju.az += az;
    this.tuju.el = Math.min(1.3, Math.max(this.elMin, this.tuju.el + el));
    this.jalan();
  }
  /** Arahkan kamera; sudut el negatif (plafon) dilihat dari bawah dengan cahaya tambahan dari lantai */
  arah(az: number, el: number) {
    this.tuju = { az, el };
    this.elMin = el < 0 ? -1.2 : 0.06;
    this.langit.groundColor.set(el < 0 ? '#fffaf0' : '#b9a68d');
    this.langit.intensity = el < 0 ? 2.1 : 1.9;
    this.jalan();
  }
  ketajaman(n: number) {
    this.r.setPixelRatio(n);
  }

  /** Dipanggil tiap bingkai; kembalikan true selama masih bergerak */
  protected langkah(dt: number): boolean {
    return dt < 0;
  }
  protected jalan() {
    if (this.raf) return;
    this.lalu = performance.now();
    const f = (now: number) => {
      this.raf = 0;
      const dt = Math.min(80, now - this.lalu);
      // HP yang keberatan: turunkan ketajaman supaya gerakannya tetap lancar
      if (dt > 45 && ++this.lambat === 12 && this.r.getPixelRatio() > 1) this.r.setPixelRatio(1);
      this.lalu = now;
      const lanjut = this.langkah(dt);
      const d = this.diam ? 1 : 1 - Math.exp(-dt / 190);
      const k = this.kini;
      const c = this.bidik();
      if (!k.jauh) Object.assign(k, c);
      k.az += (this.tuju.az - k.az) * d;
      k.el += (this.tuju.el - k.el) * d;
      k.jauh += (c.jauh - k.jauh) * d;
      k.x += (c.x - k.x) * d;
      k.y += (c.y - k.y) * d;
      k.z += (c.z - k.z) * d;
      this.gambar();
      if (
        lanjut ||
        Math.abs(this.tuju.az - k.az) + Math.abs(this.tuju.el - k.el) > 0.002 ||
        Math.abs(c.jauh - k.jauh) +
          Math.abs(c.x - k.x) +
          Math.abs(c.y - k.y) +
          Math.abs(c.z - k.z) >
          0.02
      )
        this.raf = requestAnimationFrame(f);
    };
    this.raf = requestAnimationFrame(f);
  }
  /** Titik bidik dan jarak kamera supaya semua sudut kotak pas di ruang yang kosong */
  private bidik() {
    const { atas, kanan, bawah, kiri } = this.tepi;
    const { az, el } = this.tuju;
    const t = Math.tan((this.cam.fov * Math.PI) / 360);
    const x = new Vector3(Math.cos(az), 0, -Math.sin(az));
    const z = new Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const y = z.clone().cross(x);
    const u = (Math.max(60, this.w - kanan - kiri) / this.h) * t;
    const v = (Math.max(60, this.h - atas - bawah) / this.h) * t;
    const c = this.bola.center.clone();
    let jauh = this.bola.radius * 4;
    for (let i = 0; i < 6; i++) {
      let [x0, x1, y0, y1] = [Infinity, -Infinity, Infinity, -Infinity];
      for (const s of this.sudut) {
        const p = s.clone().sub(c);
        const j = Math.max(1, jauh - p.dot(z));
        const [px, py] = [p.dot(x) / j, p.dot(y) / j];
        [x0, x1] = [Math.min(x0, px), Math.max(x1, px)];
        [y0, y1] = [Math.min(y0, py), Math.max(y1, py)];
      }
      c.addScaledVector(x, ((x0 + x1) / 2) * jauh).addScaledVector(y, ((y0 + y1) / 2) * jauh);
      jauh *= Math.max((x1 - x0) / 2 / u, (y1 - y0) / 2 / v);
    }
    return { x: c.x, y: c.y, z: c.z, jauh };
  }
  protected gambar() {
    const { w, h, cam: c, kini: k } = this;
    if (w < 2 || h < 2) return;
    const { atas, kanan, bawah, kiri } = this.tepi;
    const { x, y, z, jauh: j } = k.jauh ? k : this.bidik();
    c.aspect = w / h;
    c.position.set(
      x + Math.sin(k.az) * Math.cos(k.el) * j,
      y + Math.sin(k.el) * j,
      z + Math.cos(k.az) * Math.cos(k.el) * j,
    );
    c.lookAt(x, y, z);
    c.setViewOffset(w, h, (kanan - kiri) / 2, h / 2 - (atas + (h - atas - bawah) / 2), w, h);
    c.updateMatrixWorld();
    this.r.render(this.scene, c);
    this.berubah();
  }
  /** Titik di dunia ke piksel layar */
  layar(t: T3) {
    const v = new Vector3(...t).project(this.cam);
    return { x: ((v.x + 1) / 2) * this.w, y: ((1 - v.y) / 2) * this.h };
  }
  /** Apakah sisi dengan arah hadap (x, z) terlihat dari kamera */
  terlihat(x: number, z: number) {
    return x * Math.sin(this.kini.az) + z * Math.cos(this.kini.az) > 0.12;
  }
  /** Gambar satu kali lalu ambil hasilnya (dipakai skrip pembuat gambar kecil) */
  potret(az: number, el: number) {
    this.arah(az, el);
    this.kini = { az, el, jauh: 0, x: 0, y: 0, z: 0 };
    this.gambar();
    return this.r.domElement.toDataURL('image/png');
  }
  buang() {
    cancelAnimationFrame(this.raf);
    this.raf = -1;
    kosongkan(this.isi);
    this.r.dispose();
    this.r.forceContextLoss();
  }
}
