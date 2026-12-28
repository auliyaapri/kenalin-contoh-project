// Rumah 3D yang terbangun bertahap: pondasi -> struktur -> dinding -> atap -> finishing.
// Tiap bagian punya waktu muncul (0..5); menggeser tahap = memajukan atau memundurkan waktu.
import { Box3, Color, Group, Vector3 } from 'three';
import { Alat, bahan, kosongkan, Panggung, type Bahan, type T3 } from './alat3d';
import { petak, T, type Rumah } from './rumah';

type Gaya = 'naik' | 'turun' | 'tumbuh';
type Bagian = { g: Group; mulai: number; lama: number; gaya: Gaya; y: number; sampai: number };
type Bukaan = 'rapat' | 'jendela' | 'pintu' | 'lebar';

const Y0 = 0.45; // muka lantai dasar di atas tanah
const TEPI = 2.6; // halaman di sekeliling rumah

const lubang = (jenis: Bukaan, w: number) =>
  ({
    rapat: null,
    jendela: { w: Math.min(1.7, w * 0.56), a: 0.9, b: 2.35 },
    pintu: { w: Math.min(1.1, w * 0.5), a: 0, b: 2.35 },
    lebar: { w: w * 0.7, a: 0, b: 2.5 },
  })[jenis];

/** Satu petak dinding di antara dua kolom, memanjang di sumbu x */
function dinding(a: Alat, w: number, h: number, t: number, jenis: Bukaan, b: Bahan) {
  const o = lubang(jenis, w);
  if (!o) {
    a.kotak(w, h, t, 0, 0, 0, b);
    return;
  }
  const s = (w - o.w) / 2;
  for (const x of [-1, 1]) a.kotak(s, h, t, x * (o.w / 2 + s / 2), 0, 0, b);
  if (o.a) a.kotak(o.w, o.a, t, 0, 0, 0, b);
  a.kotak(o.w, h - o.b, t, 0, o.b, 0, b);
}
function kusen(a: Alat, w: number, jenis: Bukaan) {
  const o = lubang(jenis, w);
  if (!o) return;
  const [t, d] = [0.07, 0.22];
  const h = o.b - o.a;
  for (const x of [-1, 1]) a.kotak(t, h, d, x * (o.w / 2 - t / 2), o.a, 0, 'kayuTua');
  a.kotak(o.w, t, d, 0, o.b - t, 0, 'kayuTua');
  if (o.a) a.kotak(o.w + 0.16, 0.06, 0.32, 0, o.a - 0.05, 0.02, 'cat');
  if (jenis === 'pintu') {
    a.kotak(o.w - 2 * t, h - t, 0.06, 0, 0, 0, 'kayu');
    for (const y of [0.25, 1.25]) a.kotak(o.w - 0.42, 0.78, 0.08, 0, y, 0, 'kayuTua');
    a.bola(0.045, o.w / 2 - 0.2, 1.08, 0.07, 'krom', 2);
    return;
  }
  a.kotak(o.w - 2 * t, h - t, 0.03, 0, o.a, 0, 'jendela');
  const n = jenis === 'lebar' ? 3 : 2;
  for (let i = 1; i < n; i++) a.kotak(0.05, h, 0.1, -o.w / 2 + (i * o.w) / n, o.a, 0, 'kayuTua');
}

export class RumahTahap extends Panggung {
  private bagian: Bagian[] = [];
  private maju = 0;
  private tujuMaju = 0;
  private laju = 1 / 420; // tahap per milidetik saat dipindah
  private ini: Rumah | null = null;
  protected override rapat = 1.08;

  constructor(
    canvas: HTMLCanvasElement,
    berubah: () => void,
    private saatMaju: (n: number) => void,
  ) {
    super(canvas, berubah);
    this.tuju = { az: 0.58, el: 0.3 };
    this.kini.az = -0.5;
    this.kini.el = 0.5;
    if (this.diam) Object.assign(this.kini, this.tuju);
  }

  malam(ya: boolean) {
    this.matahari.color.set(ya ? '#b3bedb' : '#fff1da');
    this.matahari.intensity = ya ? 1.7 : 2.7;
    this.langit.color = new Color(ya ? '#a3a9ba' : '#ffffff');
    this.langit.groundColor = new Color(ya ? '#4c3526' : '#b9a285');
    this.langit.intensity = ya ? 1.7 : 1.75;
    bahan('jendela').emissiveIntensity = ya ? 1.25 : 0;
    this.jalan();
  }

  /** Pindah ke tahap n (0..5). `pelan` untuk pemutaran otomatis dari awal */
  keTahap(n: number, pelan = false) {
    this.tujuMaju = n;
    this.laju = pelan ? 1 / 1500 : 1 / 420;
    if (this.diam) this.maju = n;
    this.terapkan();
    this.jalan();
  }
  /** Ikuti geseran jari langsung */
  geser(n: number) {
    this.maju = this.tujuMaju = n;
    this.terapkan();
    this.jalan();
  }
  get posisi() {
    return this.maju;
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
    for (const b of this.bagian) {
      let v = Math.min(1, Math.max(0, (this.maju - b.mulai) / b.lama));
      if (this.maju > b.sampai) v = 1 - Math.min(1, (this.maju - b.sampai) / 0.15);
      b.g.visible = v > 0.001;
      if (!b.g.visible) continue;
      const e = 1 - (1 - v) ** 3;
      if (b.gaya === 'naik') b.g.scale.set(1, Math.max(0.001, e), 1);
      else if (b.gaya === 'turun') b.g.position.y = b.y + (1 - e) * 2.4;
      else b.g.scale.setScalar(Math.max(0.001, e));
    }
  }

  /** Bagian baru; isinya digambar relatif terhadap titik (x, y, z) */
  private buat(
    mulai: number,
    gaya: Gaya,
    di: T3,
    isi: (a: Alat) => void,
    { lama = 0.28, putar = 0, sampai = 99 } = {},
  ) {
    const g = new Group();
    g.position.set(...di);
    g.rotation.y = putar;
    isi(new Alat(g));
    this.isi.add(g);
    this.bagian.push({ g, mulai, lama, gaya, y: di[1], sampai });
  }

  bangun(r: Rumah) {
    if (this.ini && JSON.stringify(this.ini) === JSON.stringify(r)) return;
    this.ini = r;
    kosongkan(this.isi);
    this.bagian = [];
    const { p, l, lantai, atap } = r;
    const [nx, nz] = [petak(p), petak(l)];
    const [dx, dz] = [p / nx, l / nz];
    const X = Array.from({ length: nx + 1 }, (_, i) => -p / 2 + i * dx);
    const Z = Array.from({ length: nz + 1 }, (_, i) => -l / 2 + i * dz);
    const H = T.lantai;
    const puncak = Y0 + H * lantai;
    const K = T.kolom;
    const [lx, lz] = [p + 2 * TEPI, l + 2 * TEPI + 0.8];

    // Lahan selalu ada
    const lahan = new Alat(this.isi);
    lahan.kotak(lx, 0.7, lz, 0, -0.72, 0.4, 'tanah');
    this.buat(4.45, 'naik', [0, -0.02, 0.4], (a) => a.kotak(lx, 0.05, lz, 0, 0, 0, 'rumput'));

    /* 1. Tanah & pondasi */
    this.buat(
      0,
      'tumbuh',
      [0, 0, 0],
      (a) => {
        const [bx, bz] = [p / 2 + 0.9, l / 2 + 0.9];
        for (const x of [-bx, 0, bx])
          for (const z of [-bz, bz]) a.kotak(0.07, 0.75, 0.07, x, -0.05, z, 'kayu');
        for (const z of [-bz, bz]) a.kotak(2 * bx, 0.14, 0.03, 0, 0.5, z, 'papan');
        for (const x of [-bx, bx]) a.kotak(0.03, 0.14, 2 * bz, x, 0.5, 0, 'papan');
        for (const z of Z) a.batang([-bx, 0.62, z], [bx, 0.62, z], 0.008, 'oranye', 4);
        for (const x of X) a.batang([x, 0.62, -bz], [x, 0.62, bz], 0.008, 'oranye', 4);
      },
      { sampai: 1.05 },
    );
    const jalur = (
      mulai: number,
      w: number,
      h: number,
      y: number,
      b: Bahan,
      gaya: Gaya = 'naik',
    ) => {
      Z.forEach((z, i) =>
        this.buat(mulai + i * 0.04, gaya, [0, y, z], (a) => a.kotak(p + w, h, w, 0, 0, 0, b)),
      );
      X.forEach((x, i) =>
        this.buat(mulai + 0.06 + i * 0.04, gaya, [x, y, 0], (a) =>
          a.kotak(w, h * 0.98, l + w, 0, 0, 0, b),
        ),
      );
    };
    jalur(0.14, 0.95, 0.03, -0.02, 'galian');
    jalur(0.32, 0.8, 0.035, 0, 'pasir');
    // Batu kali: tumpukan batu di sepanjang jalur
    const batu = (panjang: number, a: Alat, sumbu: 'x' | 'z') => {
      const n = Math.round(panjang / 0.42);
      for (let i = 0; i <= n; i++)
        for (const [s, y, q] of [
          [-0.16, 0.1, 0.25],
          [0.16, 0.12, 0.24],
          [0, 0.24, 0.19],
        ] as const) {
          const t = -panjang / 2 + (i * panjang) / n + s * 0.4;
          const b = (['batu', 'batuTua', 'batuTerang'] as const)[(i * 2 + (s > 0 ? 1 : 0)) % 3]!;
          a.bola(q, sumbu === 'x' ? t : s, y, sumbu === 'x' ? s : t, b, 0, 0.72);
        }
    };
    Z.forEach((z, i) => this.buat(0.5 + i * 0.07, 'turun', [0, 0, z], (a) => batu(p, a, 'x')));
    X.forEach((x, i) => this.buat(0.6 + i * 0.07, 'turun', [x, 0, 0], (a) => batu(l, a, 'z')));

    /* 2. Struktur */
    jalur(1, K, 0.2, 0.27, 'beton');
    this.buat(1.12, 'naik', [0, 0.3, 0], (a) => a.kotak(p, Y0 - 0.3, l, 0, 0, 0, 'beton'));
    for (let f = 0; f < lantai; f++) {
      const y = Y0 + f * H;
      const m = 1.18 + f * 0.36;
      X.forEach((x, i) =>
        Z.forEach((z, j) =>
          this.buat(m + (i + j) * 0.02, 'naik', [x, y, z], (a) => {
            a.kotak(K, H - 0.3, K, 0, 0, 0, 'beton');
          }),
        ),
      );
      // Besi stek yang mencuat, hilang saat atap dipasang
      if (f === lantai - 1)
        X.forEach((x) =>
          Z.forEach((z) =>
            this.buat(
              m + 0.1,
              'naik',
              [x, y + H - 0.3, z],
              (a) => {
                for (const [u, v] of [
                  [-1, -1],
                  [1, -1],
                  [1, 1],
                  [-1, 1],
                ] as const)
                  a.batang([u * 0.08, 0, v * 0.08], [u * 0.08, 0.95, v * 0.08], 0.014, 'besi', 5);
              },
              { sampai: 3 },
            ),
          ),
        );
      jalur(m + 0.2, 0.2, 0.3, y + H - 0.3, 'beton', 'turun');
      if (f < lantai - 1 || atap === 'dak')
        this.buat(m + 0.3, 'turun', [0, y + H - 0.13, 0], (a) =>
          a.kotak(p + 0.2, 0.13, l + 0.2, 0, 0, 0, 'beton'),
        );
    }
    // Perancah bambu di sisi kiri
    this.buat(
      1.4,
      'naik',
      [-p / 2 - 0.75, 0, 0],
      (a) => {
        const h = puncak + 0.5;
        const n = Math.round(l / 2);
        for (let i = 0; i <= n; i++) {
          const z = -l / 2 + (i * l) / n;
          for (const x of [-0.35, 0.35]) a.batang([x, 0, z], [x, h, z], 0.035, 'kayu', 7);
          for (let y = 1.6; y < h; y += 1.6) a.batang([-0.4, y, z], [0.4, y, z], 0.03, 'kayu', 7);
          if (i < n)
            a.batang(
              [-0.35, i % 2 ? 0.2 : h - 0.4, z],
              [-0.35, i % 2 ? h - 0.4 : 0.2, z + l / n],
              0.025,
              'kayu',
              6,
            );
        }
        for (let y = 1.6; y < h; y += 1.6) {
          for (const x of [-0.35, 0.35])
            a.batang([x, y, -l / 2 - 0.2], [x, y, l / 2 + 0.2], 0.03, 'kayu', 7);
          a.kotak(0.6, 0.04, l, 0, y + 0.03, 0, 'papan');
        }
      },
      { sampai: 4.35 },
    );

    /* 3. Dinding, lalu 5. plester & cat menutupinya dari bawah */
    const pintu = nx > 2 ? Math.floor(nx / 2) : 1;
    const sisi: { di: T3; putar: number; w: number; jenis: Bukaan; urut: number; f: number }[] = [];
    for (let f = 0; f < lantai; f++) {
      const y = Y0 + f * H;
      for (let i = 0; i < nx; i++) {
        const x = X[i]! + dx / 2;
        const depan: Bukaan = f
          ? i === pintu
            ? 'lebar'
            : 'jendela'
          : i === pintu
            ? 'pintu'
            : 'lebar';
        sisi.push({ di: [x, y, l / 2], putar: 0, w: dx - K, jenis: depan, urut: i, f });
        sisi.push({
          di: [x, y, -l / 2],
          putar: Math.PI,
          w: dx - K,
          jenis: i % 2 ? 'rapat' : 'jendela',
          urut: i,
          f,
        });
      }
      for (let i = 0; i < nz; i++) {
        const z = Z[i]! + dz / 2;
        const j: Bukaan = i === nz - 1 ? 'rapat' : 'jendela';
        sisi.push({ di: [p / 2, y, z], putar: Math.PI / 2, w: dz - K, jenis: j, urut: i, f });
        sisi.push({ di: [-p / 2, y, z], putar: -Math.PI / 2, w: dz - K, jenis: j, urut: i, f });
      }
      // Sekat ruang di tengah
      const m = Math.floor(nz / 2);
      for (let i = 0; i < nx; i++)
        sisi.push({
          di: [X[i]! + dx / 2, y, Z[m]!],
          putar: 0,
          w: dx - K,
          jenis: i ? 'rapat' : 'pintu',
          urut: i + 2,
          f,
        });
    }
    for (const s of sisi) {
      const h = H - 0.3;
      this.buat(
        2 + s.f * 0.4 + s.urut * 0.05,
        'naik',
        s.di,
        (a) => dinding(a, s.w, h, 0.13, s.jenis, 'batako'),
        {
          putar: s.putar,
          lama: 0.36,
        },
      );
      // Lapisan cat menutup dinding, kolom, dan balok sekaligus
      this.buat(
        4 + s.f * 0.12 + s.urut * 0.03,
        'naik',
        s.di,
        (a) => {
          dinding(a, s.w + 0.01, h, 0.17, s.jenis, 'cat');
          a.kotak(s.w + K, 0.32, K + 0.04, 0, h - 0.01, 0, 'cat');
        },
        { putar: s.putar, lama: 0.25 },
      );
      this.buat(4.35 + s.f * 0.08 + s.urut * 0.03, 'tumbuh', s.di, (a) => kusen(a, s.w, s.jenis), {
        putar: s.putar,
        lama: 0.2,
      });
    }
    this.buat(4, 'naik', [0, Y0, 0], (a) => {
      for (const x of X) for (const z of Z) a.kotak(K + 0.04, H * lantai, K + 0.04, x, 0, z, 'cat');
    });
    this.buat(4.15, 'naik', [0, Y0, 0], (a) => a.kotak(p - 0.1, 0.03, l - 0.1, 0, 0, 0, 'granit'));

    /* 4. Atap; digambar dengan bubungan di sumbu x lalu diputar bila rumahnya lebih dalam */
    if (atap === 'dak') {
      this.buat(3.2, 'naik', [0, puncak, 0], (a) => {
        for (const z of [-1, 1]) a.kotak(p + 0.25, 0.7, 0.15, 0, 0, (z * l) / 2, 'batako');
        for (const x of [-1, 1]) a.kotak(0.15, 0.7, l + 0.25, (x * p) / 2, 0, 0, 'batako');
      });
      this.buat(3.5, 'naik', [0, puncak, 0], (a) =>
        a.kotak(p - 0.15, 0.03, l - 0.15, 0, 0, 0, 'lapisan'),
      );
      this.buat(3.7, 'turun', [-p / 4, puncak, -l / 4], (a) => {
        for (const x of [-0.5, 0.5])
          for (const z of [-0.5, 0.5]) a.kotak(0.09, 0.9, 0.09, x, 0, z, 'baja');
        a.kotak(1.3, 0.07, 1.3, 0, 0.9, 0, 'baja');
        a.tabung(0.55, 1.15, 0, 0.97, 0, 'oranye');
        a.tabung(0.55, 0.16, 0, 2.12, 0, 'oranye', 0.2);
      });
      this.buat(4.05, 'naik', [0, puncak, 0], (a) => {
        for (const z of [-1, 1]) a.kotak(p + 0.32, 0.76, 0.2, 0, 0, (z * l) / 2, 'cat');
        for (const x of [-1, 1]) a.kotak(0.2, 0.76, l + 0.32, (x * p) / 2, 0, 0, 'cat');
        for (const z of [-1, 1]) a.kotak(p + 0.42, 0.07, 0.3, 0, 0.75, (z * l) / 2, 'kayuTua');
        for (const x of [-1, 1]) a.kotak(0.3, 0.07, l + 0.42, (x * p) / 2, 0.75, 0, 'kayuTua');
      });
    } else this.atap(p, l, puncak, atap === 'limasan');

    /* 5. Halaman */
    const xp = X[pintu]! + dx / 2;
    this.buat(4.5, 'naik', [xp, 0, l / 2], (a) => {
      a.kotak(2.2, 0.3, 1.1, 0, 0, 0.65, 'granit');
      a.kotak(2.2, 0.15, 0.4, 0, 0, 1.4, 'granit');
      a.kotak(1.5, 0.04, TEPI - 0.8, 0, 0.03, 1.6 + (TEPI - 0.8) / 2, 'paving');
    });
    this.buat(4.55, 'turun', [xp, Y0 + 2.55, l / 2 + 0.7], (a) => {
      a.kotak(2.6, 0.12, 1.4, 0, 0, 0, 'kayuTua');
      a.kotak(0.5, 0.02, 0.12, 0, -0.02, 0, 'lampu');
    });
    if (lantai === 2)
      this.buat(4.5, 'turun', [xp, Y0 + H, l / 2 + 0.7], (a) => {
        a.kotak(dx, 0.14, 1.4, 0, -0.1, 0, 'cat');
        a.kotak(dx, 0.05, 0.06, 0, 1, 0.67, 'kayuTua');
        for (let i = 0; i <= 12; i++)
          a.batang(
            [-dx / 2 + (i * dx) / 12, 0, 0.67],
            [-dx / 2 + (i * dx) / 12, 1, 0.67],
            0.013,
            'hitam',
            5,
          );
        for (const s of [-1, 1]) a.kotak(0.05, 0.05, 1.3, (s * dx) / 2, 1, 0.03, 'kayuTua');
      });
    for (const [i, [x, z, s]] of (
      [
        [-lx / 2 + 0.9, lz / 2 - 0.5, 1.5],
        [lx / 2 - 1, lz / 2 - 0.7, 1.9],
        [lx / 2 - 0.9, -lz / 2 + 1.6, 2.2],
        [-lx / 2 + 0.9, -lz / 2 + 1.7, 1.8],
        [xp - 1.7, l / 2 + 1, 0.9],
      ] as const
    ).entries())
      this.buat(4.65 + i * 0.05, 'tumbuh', [x, 0, z], (a) => a.tanaman(0, 0, 0, s), { lama: 0.2 });

    // Bingkai kamera tetap sama di semua tahap
    const R = (Math.min(p, l) / 2 + T.tritisan) * T.kemiringan;
    this.pas(
      new Box3(
        new Vector3(-lx / 2 + 0.8, -0.5, -lz / 2 + 1),
        new Vector3(lx / 2 - 0.8, puncak + (atap === 'dak' ? 1.2 : R), lz / 2),
      ),
    );
    this.terapkan();
    this.gambar();
  }

  private atap(p: number, l: number, y: number, limas: boolean) {
    const putar = l > p ? Math.PI / 2 : 0;
    const [L, S] = [Math.max(p, l), Math.min(p, l)];
    const o = T.tritisan;
    const m = T.kemiringan;
    const [a, b] = [L / 2 + o, S / 2 + o];
    const y0 = 0.22 - o * m; // atap duduk sedikit di atas balok, tritisannya turun
    const h = b * m; // tinggi bubungan dari tepi tritisan
    const ujung = limas ? a - b : a;
    // Kuda-kuda
    const n = Math.round(L / 1.5);
    for (let i = 0; i <= n; i++) {
      const x = -L / 2 + (i * L) / n;
      const t = Math.min(h, limas ? (a - Math.abs(x)) * m : h) + y0 - 0.16;
      if (t < 0.25) continue;
      const q = S / 2 - t / m;
      this.buat(
        3 + i * 0.04,
        'turun',
        [0, y, 0],
        (g) => {
          const z = Math.max(0, q);
          g.batang([x, 0.05, -S / 2], [x, 0.05, S / 2], 0.035, 'baja', 6);
          for (const s of [-1, 1]) {
            g.batang([x, 0.02, (s * S) / 2], [x, t, s * z], 0.035, 'baja', 6);
            g.batang(
              [x, 0.05, (s * S) / 5],
              [x, t * 0.62, s * (S / 2 - (t * 0.62) / m)],
              0.022,
              'baja',
              6,
            );
            g.batang([x, 0.05, (s * S) / 5], [x, t, s * z], 0.022, 'baja', 6);
          }
          if (z) g.batang([x, t, -z], [x, t, z], 0.03, 'baja', 6);
        },
        { putar },
      );
    }
    // Reng
    this.buat(
      3.35,
      'turun',
      [0, y, 0],
      (g) => {
        for (let i = 0; i <= 7; i++) {
          const k = i / 7;
          const [z, yy] = [b * (1 - k), y0 + h * k - 0.05];
          const x = limas ? a - b * k : a;
          for (const s of [-1, 1]) {
            g.batang([-x, yy, s * z], [x, yy, s * z], 0.022, 'kayu', 5);
            if (limas) g.batang([s * x, yy, -z], [s * x, yy, z], 0.022, 'kayu', 5);
          }
        }
      },
      { putar },
    );
    // Segitiga dinding di ujung atap pelana
    if (!limas)
      for (const s of [-1, 1])
        for (const [mulai, bhn, t] of [
          [3.2, 'batako', 0],
          [4.1, 'cat', 0.03],
        ] as const)
          this.buat(
            mulai,
            'naik',
            [0, y, 0],
            (g) => {
              const x = s * (L / 2 + t);
              g.bidang(
                s > 0
                  ? [
                      [x, 0, S / 2],
                      [x, 0, -S / 2],
                      [x, (S / 2) * m + 0.1, 0],
                    ]
                  : [
                      [x, 0, -S / 2],
                      [x, 0, S / 2],
                      [x, (S / 2) * m + 0.1, 0],
                    ],
                bhn,
              );
            },
            { putar },
          );
    // Penutup atap, satu bidang demi satu
    const P: [T3, T3, T3, T3] = [
      [-a, y0, b],
      [a, y0, b],
      [ujung, y0 + h, 0],
      [-ujung, y0 + h, 0],
    ];
    const balik = (t: T3): T3 => [-t[0], t[1], -t[2]];
    this.buat(3.55, 'turun', [0, y, 0], (g) => g.bidang(P, 'genteng'), { putar });
    this.buat(3.65, 'turun', [0, y, 0], (g) => g.bidang(P.map(balik), 'genteng'), { putar });
    if (limas) {
      const Q: T3[] = [
        [a, y0, b],
        [a, y0, -b],
        [ujung, y0 + h, 0],
      ];
      this.buat(3.72, 'turun', [0, y, 0], (g) => g.bidang(Q, 'genteng'), { putar });
      this.buat(3.76, 'turun', [0, y, 0], (g) => g.bidang(Q.map(balik), 'genteng'), { putar });
    }
    this.buat(
      3.85,
      'turun',
      [0, y, 0],
      (g) => {
        g.batang([-ujung, y0 + h, 0], [ujung, y0 + h, 0], 0.1, 'bubungan', 10);
        for (const s of [-1, 1])
          for (const t of [-1, 1])
            if (limas)
              g.batang([s * ujung, y0 + h, 0], [s * a, y0 + 0.02, t * b], 0.085, 'bubungan', 10);
      },
      { putar, lama: 0.14 },
    );
    this.buat(
      4.1,
      'turun',
      [0, y, 0],
      (g) => {
        for (const s of [-1, 1]) {
          g.kotak(2 * a + 0.06, 0.2, 0.05, 0, y0 - 0.19, s * b, 'kayuTua');
          if (limas) g.kotak(0.05, 0.2, 2 * b + 0.06, s * a, y0 - 0.19, 0, 'kayuTua');
          else
            for (const t of [-1, 1]) {
              const d = Math.hypot(b, h);
              const k = g.kotak(0.05, 0.2, d, s * a, y0 + h / 2 - 0.16, (t * b) / 2, 'kayuTua');
              k.rotation.x = t * Math.atan(m);
            }
        }
        // Plafon tritisan
        for (const s of [-1, 1]) g.kotak(2 * a, 0.03, o, 0, y0 - 0.03, s * (b - o / 2), 'cat');
        if (limas)
          for (const s of [-1, 1]) g.kotak(o, 0.03, 2 * b, s * (a - o / 2), y0 - 0.03, 0, 'cat');
      },
      { putar },
    );
  }
}
