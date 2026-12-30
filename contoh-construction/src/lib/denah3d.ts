// Denah yang berdiri jadi rumah: garis denah, dinding setengah, isi ruang, lalu dinding penuh dan atap.
// Dua lantai digambar berdampingan supaya keduanya terlihat; lantai atas naik ke tempatnya saat atap dipasang.
import { Box3, Group, Mesh, Vector3 } from 'three';
import { Alat, kosongkan, Panggung, satukan, semuaMesh, type Bahan, type T3 } from './alat3d';
import {
  BELAKANG,
  DEPAN,
  susun,
  TINGGI as H,
  type Denah,
  type Jenis,
  type Ruang,
  type Susunan,
} from './denah';
import { perabot } from './perabot3d';

type Gaya = 'denah' | 'naik' | 'turun' | 'tumbuh';
type Bagian = { g: Group; mulai: number; lama: number; gaya: Gaya; y: number };
type Buka = { di: number; w: number; jenis: 'pintu' | 'jendela' | 'kaca' | 'utama' };

const POTONG = 1.2; // tinggi dinding saat isi rumah diperlihatkan
const TEBAL = 0.14;
const KAMERA = [
  { az: 0.42, el: 1.12 },
  { az: 0.55, el: 0.82 },
  { az: 0.55, el: 0.8 },
  { az: 0.62, el: 0.3 },
] as const;
const PENUTUP: Record<Jenis, Bahan> = {
  kamar: 'papan',
  kerja: 'papan',
  mushola: 'papan',
  mandi: 'mosaik',
  cuci: 'paving',
  taman: 'rumput',
  keluarga: 'granit',
  dapur: 'granit',
  santai: 'granit',
  belajar: 'granit',
};
const jepit = (v: number) => Math.min(1, Math.max(0, v));

export class RumahDenah extends Panggung {
  private bagian: Bagian[] = [];
  private tutup: Group[] = [];
  private lt: Group[] = [];
  private maju = 0;
  private tujuMaju = 0;
  private laju = 1 / 850;
  private geserX = 0;
  private data: Denah | null = null;

  constructor(
    canvas: HTMLCanvasElement,
    berubah: () => void,
    private saatMaju: (n: number) => void,
  ) {
    super(canvas, berubah);
    this.tuju = { ...KAMERA[0] };
    Object.assign(this.kini, this.tuju);
    // Bayangan hanya dihitung ulang kalau ada yang bergerak, bukan saat rumahnya diputar
    this.r.shadowMap.autoUpdate = false;
    this.langit.groundColor.set('#a9b8a4');
    this.langit.intensity = 1.55;
    this.matahari.intensity = 2.9;
  }

  /** Pindah ke tahap 0..3; `pelan` untuk pemutaran pertama */
  keTahap(n: number, pelan = false) {
    this.tujuMaju = n;
    this.laju = pelan ? 1 / 1700 : 1 / 850;
    if (this.diam) {
      this.maju = n;
      this.saatMaju(n);
    }
    this.arahkan();
    this.terapkan();
    this.bingkai();
  }
  /** Rumah yang sudah jadi dilihat dari sisi yang berjendela */
  private arahkan() {
    const { az, el } = KAMERA[this.tujuMaju]!;
    this.tuju = { az: this.tujuMaju > 2 && !this.data?.balik ? -az : az, el };
  }
  /** Langsung ke tahap n tanpa gerakan (link yang dibagikan) */
  lompat(n: number) {
    this.maju = n;
    this.saatMaju(n);
    this.keTahap(n);
  }

  protected override langkah(dt: number) {
    const d = this.tujuMaju - this.maju;
    if (!d) return false;
    const l = dt * this.laju;
    this.maju = Math.abs(d) <= l ? this.tujuMaju : this.maju + Math.sign(d) * l;
    this.terapkan();
    this.saatMaju(this.maju);
    return this.maju !== this.tujuMaju;
  }

  private terapkan() {
    this.r.shadowMap.needsUpdate = true;
    const t = this.maju;
    for (const b of this.bagian) {
      const e = 1 - (1 - jepit((t - b.mulai) / b.lama)) ** 3;
      if (b.gaya === 'denah') {
        b.g.scale.y = 0.035 + 0.965 * e;
        continue;
      }
      b.g.visible = e > 0.001;
      if (b.gaya === 'naik') b.g.scale.y = Math.max(0.001, e);
      else if (b.gaya === 'turun') b.g.position.y = b.y + (1 - e) * 2.6;
      else b.g.scale.setScalar(Math.max(0.001, e));
    }
    for (const m of this.tutup) m.visible = t < 2.42;
    // Lantai atas: dari samping (atau melayang di layar tegak) ke atas lantai dasar
    const atas = this.lt[1];
    if (!atas) return;
    const v = jepit((t - 2) / 0.42);
    const e = v * v * (3 - 2 * v);
    if (this.tegak) atas.position.set(0, H + (1 - e) * 5.2, 0);
    else atas.position.set((1 - e) * this.geserX, H * e + Math.sin(e * Math.PI) * 2.4, 0);
  }
  private get tegak() {
    const { atas, kanan, bawah, kiri } = this.tepi;
    return this.w - kiri - kanan < (this.h - atas - bawah) * 0.95;
  }
  override ukuran(...a: Parameters<Panggung['ukuran']>) {
    super.ukuran(...a);
    if (!this.data) return;
    this.terapkan();
    this.bingkai();
  }

  /** Kamera memuat dua lantai yang berdampingan, atau rumah yang sudah utuh */
  private bingkai() {
    if (!this.data) return;
    this.r.shadowMap.needsUpdate = true;
    const { lantai, atap, balik } = this.data;
    const { w, d, kiri, kanan } = susun(this.data);
    const [a, b] = balik ? [kanan, kiri] : [kiri, kanan];
    const kotak = (x: number, y0: number, y1: number, tepi: number) =>
      new Box3(
        new Vector3(x - w / 2 - tepi, y0, -d / 2 - tepi),
        new Vector3(x + w / 2 + tepi, y1, d / 2 + tepi),
      );
    const lahan = new Box3(
      new Vector3(-w / 2 - a - 0.25, -0.7, -d / 2 - BELAKANG - 0.25),
      new Vector3(w / 2 + b + 0.25, 0.7, d / 2 + DEPAN + 0.25),
    );
    const dasar = kotak(0, 0, 1.4, 0);
    if (this.tujuMaju > 2) {
      const y = H * lantai;
      if (atap === 'dak') this.pas(lahan, kotak(0, 0, y + 0.9, 0.4));
      else {
        const puncak = new Box3(
          new Vector3(-0.1, y, -d / 2 - 0.7),
          new Vector3(0.1, y + 0.2 + (w / 2) * 0.55, d / 2 + 0.7),
        );
        this.pas(lahan, kotak(0, 0, y, 0.7), puncak);
      }
    } else if (lantai === 1) this.pas(lahan, dasar);
    else if (this.tegak) this.pas(lahan, dasar, kotak(0, H + 5, H + 6.6, 0.1));
    else this.pas(lahan, dasar, kotak(this.geserX, -0.2, 1.4, 0.1));
  }

  private buat(
    f: number,
    mulai: number,
    gaya: Gaya,
    di: T3,
    isi: (a: Alat) => void,
    { lama = 0.3, putar = 0 } = {},
  ) {
    const g = new Group();
    g.position.set(...di);
    g.rotation.y = putar;
    isi(new Alat(g));
    const tutup = this.tutup.filter((t) => t.parent === g);
    for (const t of tutup) satukan(t, semuaMesh(t));
    const milikTutup = new Set(tutup.flatMap(semuaMesh));
    satukan(
      g,
      semuaMesh(g).filter((m) => !milikTutup.has(m)),
    );
    this.lt[f]!.add(g);
    this.bagian.push({ g, mulai, lama, gaya, y: di[1] });
  }

  /** Dinding lurus dari a ke b di sepanjang sumbu x atau z, dengan bukaan di posisi `di` */
  private dinding(
    f: number,
    mulai: number,
    sumbu: 'x' | 'z',
    [a, b]: readonly [number, number],
    tetap: number,
    buka: Buka[] = [],
  ) {
    const letak: T3 = sumbu === 'x' ? [0, 0, tetap] : [tetap, 0, 0];
    const putar = sumbu === 'x' ? 0 : -Math.PI / 2;
    const urut = [...buka].sort((p, q) => p.di - q.di);
    const padat: [number, number][] = [];
    let t = a;
    for (const o of urut) {
      padat.push([t, o.di - o.w / 2]);
      t = o.di + o.w / 2;
    }
    padat.push([t, b]);
    const kotak = (g: Alat, p: number, q: number, y: number, h: number, m: Bahan, tebal = TEBAL) =>
      q - p > 0.01 ? g.kotak(q - p, h, tebal, (p + q) / 2, y, 0, m) : null;
    this.buat(
      f,
      mulai,
      'denah',
      letak,
      (g) => {
        const tutup = g.grup();
        this.tutup.push(tutup.g);
        for (const [p, q] of padat) {
          kotak(g, p, q, 0, POTONG, 'cat');
          kotak(tutup, p, q, POTONG, 0.03, 'potong', TEBAL + 0.012);
        }
        for (const o of urut) {
          const [p, q] = [o.di - o.w / 2, o.di + o.w / 2];
          if (o.jenis === 'jendela') {
            kotak(g, p, q, 0, 0.85, 'cat');
            kotak(g, p, q, 0.85, POTONG - 0.85, 'jendela', 0.03);
          } else if (o.jenis === 'kaca') kotak(g, p, q, 0.04, POTONG - 0.04, 'jendela', 0.03);
          else if (o.jenis === 'utama')
            kotak(g, p + 0.03, q - 0.03, 0.02, POTONG - 0.02, 'kayuTua', 0.06);
          else
            g.grup(p + 0.02, 0.02, 0, -1.15).kotak(
              o.w - 0.06,
              POTONG - 0.02,
              0.04,
              (o.w - 0.06) / 2,
              0,
              0,
              'kayu',
            );
        }
      },
      { putar, lama: 0.5 },
    );
    this.buat(
      f,
      2.42,
      'naik',
      [letak[0], POTONG, letak[2]],
      (g) => {
        const h = H - POTONG;
        for (const [p, q] of padat) kotak(g, p, q, 0, h, 'cat');
        for (const o of urut) {
          const [p, q] = [o.di - o.w / 2, o.di + o.w / 2];
          const atas = (o.jenis === 'pintu' || o.jenis === 'utama' ? 2.15 : 2.3) - POTONG;
          kotak(g, p, q, atas, h - atas, 'cat');
          if (o.jenis === 'utama') kotak(g, p + 0.03, q - 0.03, 0, atas, 'kayuTua', 0.06);
          else if (o.jenis !== 'pintu') {
            kotak(g, p, q, 0, atas, 'jendela', 0.03);
            const tiang = o.w > 1.7 ? [-0.5, -1 / 6, 1 / 6, 0.5] : [-0.5, 0, 0.5];
            for (const x of tiang)
              g.kotak(0.05, atas, 0.09, o.di + x * (o.w - 0.06), 0, 0, 'hitam');
            kotak(g, p, q, atas - 0.05, 0.05, 'hitam', 0.09);
          }
        }
      },
      { putar, lama: 0.22 },
    );
  }

  bangun(q: Denah) {
    if (this.data && JSON.stringify(this.data) === JSON.stringify(q)) return;
    const cermin = this.data && this.data.balik !== q.balik;
    this.data = q;
    if (cermin) this.arahkan();
    kosongkan(this.isi);
    this.bagian = [];
    this.tutup = [];
    this.lt = Array.from({ length: q.lantai }, () => {
      const g = new Group();
      // Denah dibalik = tiap lantai dicerminkan
      g.scale.x = q.balik ? -1 : 1;
      this.isi.add(g);
      return g;
    });
    const s = susun(q);
    this.geserX = s.w + s.kiri + s.kanan + 1.6;
    this.halaman(q, s);
    for (let f = 0; f < q.lantai; f++) this.lantai(q, f, s);
    this.atap(q.lantai - 1, s.w, s.d, q.atap);
    for (const g of this.lt)
      satukan(
        g,
        g.children.filter((m) => m instanceof Mesh),
      );
    this.terapkan();
    this.bingkai();
    this.gambar();
  }

  private halaman(q: Denah, { w, d, kiri, kanan }: Susunan) {
    const a = new Alat(this.lt[0]!);
    const L = w + kiri + kanan + 0.5;
    const P = d + DEPAN + BELAKANG + 0.5;
    const [x, z] = [(kanan - kiri) / 2, (DEPAN - BELAKANG) / 2];
    const depan = d / 2 + DEPAN;
    a.pelatBulat(L, 0.5, P, 1.3, x, -0.72, z, 'tanah');
    a.pelatBulat(L, 0.06, P, 1.3, x, -0.22, z, 'rumput');
    // Carport di sisi ruang keluarga, pijakan batu ke pintu
    const car = Math.min(3, w * 0.45);
    const cx = w / 2 - car / 2 - 0.05;
    a.pelatBulat(car, 0.06, DEPAN - 0.1, 0.95, cx, -0.16, d / 2 + DEPAN / 2, 'paving');
    a.kotak(w * 0.98, 0.1, 1.1, 0, -0.16, d / 2 + 0.55, 'granit');
    for (const j of [1.6, 2.3, 3, 3.7])
      a.kotak(0.95, 0.05, 0.45, cx - car / 2 - 0.65, -0.16, d / 2 + j, 'beton');
    const tanaman: [number, number, number][] = [
      [-w / 2 + 0.3, depan - 0.7, 1.7],
      [-w / 2 + 1.7, depan - 0.9, 1.05],
      [-w / 2 + 0.4, d / 2 + 1.8, 0.95],
      [w / 2 - 0.6, -d / 2 - 0.8, 1.5],
      [-w / 2 + 0.7, -d / 2 - 0.8, 1.2],
    ];
    tanaman.forEach(([tx, tz, s], i) =>
      this.buat(0, 1.25 + i * 0.06, 'tumbuh', [tx, -0.16, tz], (g) => g.tanaman(0, 0, 0, s)),
    );
    // Pagar rendah, terbuka di depan carport
    this.buat(0, 1.5, 'naik', [0, -0.16, depan], (g) => {
      const [p, r] = [-w / 2 - kiri + 1, cx - car / 2 - 0.1];
      g.kotak(r - p, 0.45, 0.14, (p + r) / 2, 0, 0, 'batuAlam');
      for (let u = p + 0.1; u < r; u += 0.16) g.kotak(0.03, 0.5, 0.03, u, 0.45, 0, 'hitam');
      g.kotak(r - p, 0.05, 0.05, (p + r) / 2, 0.95, 0, 'hitam');
    });
    // Kanopi carport, sekaligus balkon di rumah dua lantai
    this.buat(0, 2.62, 'turun', [cx, 0, d / 2], (g) => {
      const j = DEPAN - 0.3;
      for (const s of [-1, 1])
        g.kotak(0.1, 2.62, 0.1, s * (car / 2 - 0.1), -0.16, j - 0.2, 'hitam');
      g.kotak(car + 0.1, 0.12, j, 0, 2.46, j / 2, 'hitam');
      g.kotak(car - 0.1, 0.02, j - 0.2, 0, 2.43, j / 2, 'kayu');
    });
    if (q.lantai === 2)
      this.buat(1, 2.7, 'turun', [cx, 0, d / 2], (g) => {
        const t = -0.42;
        g.kotak(car + 0.1, 0.05, 0.05, 0, 0.95, 1.3, 'hitam');
        for (let i = 0; i <= 18; i++)
          g.kotak(0.02, 0.95 - t, 0.02, -car / 2 + (i * car) / 18, t, 1.3, 'hitam');
        for (const s of [-1, 1]) {
          const u = s * (car / 2 + 0.02);
          g.kotak(0.05, 0.05, 1.3, u, 0.95, 0.65, 'hitam');
          for (let i = 1; i < 7; i++) g.kotak(0.02, 0.95 - t, 0.02, u, t, (i * 1.3) / 7, 'hitam');
        }
      });
  }

  private lantai(q: Denah, f: number, s: Susunan) {
    const { w, d } = s;
    const a = new Alat(this.lt[f]!);
    const [t0, t1] = s.tengah[f]!;
    // Tangga berada di tempat yang sama di kedua lantai, menempel ke tepi kanan lajur tengah
    const xt = Math.min(...s.tengah.map((t) => t[1])) - 0.56;
    const tangga = q.lantai === 2 ? { x: xt, z0: d / 2 - d * 0.4, z1: d / 2 - d * 0.4 - 3 } : null;
    const ruang = s.ruang.filter((r) => r.f === f);
    const lubang = f ? tangga : null;

    /** Bidang lantai dengan lubang tangga */
    const pelat = (
      [x0, x1]: readonly [number, number],
      [z0, z1]: readonly [number, number],
      y: number,
      h: number,
      b: Bahan,
    ) => {
      const isi = (p: number, r: number, m: number, n: number) => {
        if (r - p > 0.01 && n - m > 0.01) a.kotak(r - p, h, n - m, (p + r) / 2, y, (m + n) / 2, b);
      };
      if (!lubang) return isi(x0, x1, z0, z1);
      const jepitZ = (v: number) => Math.min(z1, Math.max(z0, v));
      const [m, n] = [jepitZ(lubang.z1), jepitZ(lubang.z0)];
      isi(x0, x1, z0, m);
      isi(x0, x1, n, z1);
      isi(x0, Math.min(x1, lubang.x - 0.48), m, n);
      isi(Math.max(x0, lubang.x + 0.48), x1, m, n);
    };
    pelat([-w / 2 - 0.05, w / 2 + 0.05], [-d / 2 - 0.05, d / 2 + 0.05], -0.19, 0.18, 'beton');
    for (const r of ruang)
      pelat(
        [r.x - r.w / 2, r.x + r.w / 2],
        [r.z - r.d / 2, r.z + r.d / 2],
        -0.012,
        0.02,
        PENUTUP[r.jenis],
      );

    /* Bukaan */
    const depan: Buka[] = [];
    const belakang: Buka[] = [];
    const luar: Record<string, Buka[]> = { '-1': [], '1': [] };
    const dalam: Record<string, Buka[]> = { '-1': [], '1': [] };
    for (const r of ruang) {
      if (!r.sisi) continue;
      const kecil = r.jenis === 'mandi' || r.jenis === 'cuci';
      if (r.z + r.d / 2 > d / 2 - 0.01)
        depan.push({ di: r.x, w: Math.min(2, r.w * 0.6), jenis: 'jendela' });
      if (r.z - r.d / 2 < -d / 2 + 0.01 && !kecil)
        belakang.push({ di: r.x, w: Math.min(1.6, r.w * 0.5), jenis: 'jendela' });
      luar[r.sisi]!.push({ di: r.z, w: kecil ? 0.7 : Math.min(1.5, r.d * 0.5), jenis: 'jendela' });
      dalam[r.sisi]!.push({
        di: r.z,
        w: r.jenis === 'mandi' ? 0.75 : 0.88,
        jenis: r.jenis === 'taman' ? 'kaca' : 'pintu',
      });
    }
    const lt = t1 - t0;
    if (f) depan.push({ di: (t0 + t1) / 2, w: lt * 0.66, jenis: 'kaca' });
    else
      depan.push(
        { di: t0 + 0.75, w: 1, jenis: 'utama' },
        { di: (t0 + 1.5 + t1) / 2, w: Math.max(0.9, lt - 2.1), jenis: 'kaca' },
      );
    belakang.push({ di: t0 + lt * 0.4, w: Math.min(1.8, lt * 0.45), jenis: 'jendela' });

    /* Dinding luar, lalu dalam */
    const m = 0.02 + f * 0.12;
    const lebar = [-w / 2, w / 2] as const;
    const panjang = [-d / 2 + TEBAL, d / 2 - TEBAL] as const;
    this.dinding(f, m, 'x', lebar, d / 2 - TEBAL / 2, depan);
    this.dinding(f, m + 0.08, 'x', lebar, -d / 2 + TEBAL / 2, belakang);
    this.dinding(f, m + 0.04, 'z', panjang, -w / 2 + TEBAL / 2, luar['-1']);
    this.dinding(f, m + 0.12, 'z', panjang, w / 2 - TEBAL / 2, luar['1']);
    for (const sisi of [-1, 1] as const) {
      const r = ruang.filter((x) => x.sisi === sisi);
      if (!r.length) continue;
      this.dinding(f, m + 0.2, 'z', panjang, sisi < 0 ? t0 : t1, dalam[sisi]);
      r.slice(0, -1).forEach((x, i) => {
        const tepi = x.w / 2 - TEBAL / 2;
        this.dinding(f, m + 0.26 + i * 0.05, 'x', [x.x - tepi, x.x + tepi], x.z - x.d / 2);
      });
    }

    /* Isi ruang */
    ruang.forEach((r, i) =>
      this.buat(f, 1.02 + (i / ruang.length) * 0.6, 'tumbuh', [r.x, 0, r.z], (g) => {
        const isi = g.grup();
        // Ruang di lajur kanan dicerminkan supaya pintunya tetap menghadap tengah
        if (r.sisi > 0) isi.g.scale.x = -1;
        perabot(isi, r, !!tangga);
      }),
    );
    if (tangga && !f)
      this.buat(f, 1.1, 'naik', [tangga.x, 0, tangga.z0], (g) => {
        const n = 15;
        const maju = 3 / n;
        for (let i = 0; i < n; i++) {
          const y = ((i + 1) * H) / n;
          g.kotak(0.9, 0.05, maju + 0.03, 0, y - 0.05, -(i + 0.5) * maju, 'kayuTerang');
          g.kotak(0.86, H / n, 0.03, 0, y - H / n, -i * maju, 'putih');
        }
        g.batang([-0.45, 0.1, 0], [-0.45, H, -3], 0.05, 'hitam', 6);
        g.batang([-0.45, 0.95, 0], [-0.45, H + 0.85, -3], 0.025, 'hitam', 6);
        g.batang([-0.45, 0, 0], [-0.45, 0.95, 0], 0.025, 'hitam', 6);
      });
    if (lubang)
      this.buat(f, 1.2, 'naik', [lubang.x - 0.5, 0, lubang.z0], (g) => {
        for (let i = 0; i <= 10; i++) g.kotak(0.02, 0.9, 0.02, 0, 0, -i * 0.3, 'hitam');
        g.kotak(0.05, 0.05, 3, 0, 0.9, -1.5, 'kayuTua');
      });
  }

  private atap(f: number, w: number, d: number, jenis: Denah['atap']) {
    const buat = (mulai: number, gaya: Gaya, isi: (a: Alat) => void) =>
      this.buat(f, mulai, gaya, [0, H, 0], isi, { lama: 0.24 });
    if (jenis === 'dak') {
      buat(2.6, 'turun', (a) => a.kotak(w + 0.9, 0.16, d + 0.9, 0, 0, 0, 'cat'));
      buat(2.7, 'naik', (a) => {
        for (const s of [-1, 1]) {
          a.kotak(w + 0.1, 0.65, 0.14, 0, 0.16, (s * d) / 2, 'cat');
          a.kotak(0.14, 0.65, d + 0.1, (s * w) / 2, 0.16, 0, 'cat');
          a.kotak(w + 0.2, 0.05, 0.24, 0, 0.8, (s * d) / 2, 'hitam');
          a.kotak(0.24, 0.05, d + 0.2, (s * w) / 2, 0.8, 0, 'hitam');
        }
        a.kotak(w - 0.1, 0.02, d - 0.1, 0, 0.16, 0, 'lapisan');
      });
      buat(2.76, 'turun', (a) => {
        for (let i = 0; i < 3; i++)
          for (const s of [-1, 1])
            a.kotak(1.05, 0.05, 1.7, -w / 4 + i * 1.12, 0.62, s * 0.95, 'surya').rotation.x = 0.2;
      });
      return;
    }
    // Pelana: bubungan searah kedalaman rumah, segitiganya menghadap jalan
    const o = 0.7;
    const m = 0.55;
    const [b, c] = [w / 2 + o, d / 2 + o];
    const y0 = 0.1 - o * m;
    const h = b * m;
    buat(2.55, 'turun', (a) => {
      for (let i = 0; i <= 5; i++) {
        const z = -d / 2 + 0.2 + (i * (d - 0.4)) / 5;
        a.batang([-w / 2, 0.05, z], [w / 2, 0.05, z], 0.035, 'baja', 6);
        for (const s of [-1, 1])
          a.batang([(s * w) / 2, 0.05, z], [0, (w / 2) * m, z], 0.035, 'baja', 6);
      }
    });
    buat(2.6, 'naik', (a) => {
      for (const s of [-1, 1]) {
        const z = s * (d / 2 - 0.02);
        a.bidang(
          [
            [(-s * w) / 2, 0, z],
            [(s * w) / 2, 0, z],
            [0, (w / 2) * m, z],
          ],
          'cat',
        );
      }
      // Kisi kayu di segitiga depan
      for (let x = -w * 0.2; x <= w * 0.2; x += 0.16)
        a.kotak(0.07, (w / 2 - Math.abs(x)) * m - 0.35, 0.06, x, 0.12, d / 2 + 0.01, 'kayu');
    });
    const sisi: T3[] = [
      [b, y0, c],
      [b, y0, -c],
      [0, y0 + h, -c],
      [0, y0 + h, c],
    ];
    buat(2.68, 'turun', (a) => a.bidang(sisi, 'genteng'));
    buat(2.72, 'turun', (a) =>
      a.bidang(
        sisi.map(([x, y, z]): T3 => [-x, y, -z]),
        'genteng',
      ),
    );
    buat(2.75, 'turun', (a) => {
      a.batang([0, y0 + h + 0.02, -c], [0, y0 + h + 0.02, c], 0.1, 'bubungan', 10);
      for (const s of [-1, 1]) {
        a.kotak(0.05, 0.18, 2 * c, s * b, y0 - 0.17, 0, 'hitam');
        for (const t of [-1, 1]) {
          const y = y0 + h / 2 - 0.16;
          const k = a.kotak(Math.hypot(b, h), 0.18, 0.05, (s * b) / 2, y, t * c, 'hitam');
          k.rotation.z = -s * Math.atan(m);
        }
      }
    });
  }

  /** Titik tengah ruang di layar, untuk menempelkan tulisan namanya */
  titikRuang(r: Ruang) {
    const g = this.lt[r.f];
    if (!g) return null;
    const p = new Vector3(g.position.x + r.x * g.scale.x, g.position.y + 0.3, r.z);
    const atas = this.lt[1];
    if (atas && !r.f && this.data) {
      // Tertutup lantai atas yang melayang di layar tegak
      const { w, d } = susun(this.data);
      const arah = this.cam.position.clone().sub(p);
      p.addScaledVector(arah, (atas.position.y - p.y) / arah.y);
      if (Math.abs(p.x - atas.position.x) < w / 2 && Math.abs(p.z) < d / 2 + 0.6) return null;
      p.addScaledVector(arah, -(atas.position.y - g.position.y - 0.3) / arah.y);
    }
    return this.layar(p.toArray());
  }
}
