import type { Formasi } from "./types";

export type StatItem = Pick<
  Formasi,
  | "instansi"
  | "instansi_singkat"
  | "jenis_formasi"
  | "jenis_formasi_label"
  | "jenis_formasi_slug"
  | "jumlah_jurusan"
  | "fokus_kurang_dari_10"
  | "hanya_s1_informatika"
  | "pendidikan"
  | "jumlah"
>;

export type InstansiStat = {
  instansi: string;
  instansi_singkat: string;
  formasi: number;
  kebutuhan: number;
  fokus_formasi: number;
  fokus_kebutuhan: number;
  eksklusif_formasi: number;
};

export type JenisStat = {
  jenis_formasi: string;
  label: string;
  slug: string;
  formasi: number;
  kebutuhan: number;
};

export type JurusanBucket = {
  jumlah_jurusan: number;
  formasi: number;
  kebutuhan: number;
  eksklusif: number;
};

export type Stats = {
  totalFormasi: number;
  totalKebutuhan: number;
  totalInstansi: number;
  totalJenisFormasi: number;
  totalFokus: number;
  kebutuhanFokus: number;
  instansiFokus: number;
  totalEksklusif: number;
  kebutuhanEksklusif: number;
  minJurusan: number;
  maxJurusan: number;
  byInstansi: InstansiStat[];
  byInstansiKebutuhan: InstansiStat[];
  byJenis: JenisStat[];
  fokusByInstansi: InstansiStat[];
  fokusByJurusan: JurusanBucket[];
};

function aggregateInstansi(items: StatItem[]): InstansiStat[] {
  const map = new Map<string, InstansiStat>();

  for (const item of items) {
    let row = map.get(item.instansi);
    if (!row) {
      row = {
        instansi: item.instansi,
        instansi_singkat: item.instansi_singkat,
        formasi: 0,
        kebutuhan: 0,
        fokus_formasi: 0,
        fokus_kebutuhan: 0,
        eksklusif_formasi: 0,
      };
      map.set(item.instansi, row);
    }
    row.formasi += 1;
    row.kebutuhan += item.jumlah;
    if (item.fokus_kurang_dari_10) {
      row.fokus_formasi += 1;
      row.fokus_kebutuhan += item.jumlah;
    }
    if (item.hanya_s1_informatika) {
      row.eksklusif_formasi += 1;
    }
  }

  return [...map.values()].sort(
    (a, b) =>
      b.formasi - a.formasi ||
      b.kebutuhan - a.kebutuhan ||
      a.instansi.localeCompare(b.instansi, "id"),
  );
}

/**
 * Hitung statistik dari sekumpulan formasi.
 * - Untuk beranda, kirim seluruh formasi S-1 Informatika (526).
 * - Untuk halaman fokus, kirim hanya formasi < 10 jurusan (54), sehingga
 *   byInstansi dan totalFokus sama-sama menggambarkan irisan fokus.
 */
export function computeStats(items: StatItem[]): Stats {
  const fokus = items.filter((item) => item.fokus_kurang_dari_10);
  const eksklusif = items.filter((item) => item.hanya_s1_informatika);

  const byInstansi = aggregateInstansi(items);
  const byInstansiKebutuhan = [...byInstansi].sort(
    (a, b) =>
      b.kebutuhan - a.kebutuhan ||
      b.formasi - a.formasi ||
      a.instansi.localeCompare(b.instansi, "id"),
  );

  const jenisMap = new Map<string, JenisStat>();
  for (const item of items) {
    let row = jenisMap.get(item.jenis_formasi);
    if (!row) {
      row = {
        jenis_formasi: item.jenis_formasi,
        label: item.jenis_formasi_label,
        slug: item.jenis_formasi_slug,
        formasi: 0,
        kebutuhan: 0,
      };
      jenisMap.set(item.jenis_formasi, row);
    }
    row.formasi += 1;
    row.kebutuhan += item.jumlah;
  }

  const byJenis = [...jenisMap.values()].sort(
    (a, b) => b.formasi - a.formasi || a.label.localeCompare(b.label, "id"),
  );

  const fokusByJurusan: JurusanBucket[] = Array.from({ length: 9 }, (_, index) => ({
    jumlah_jurusan: index + 1,
    formasi: 0,
    kebutuhan: 0,
    eksklusif: 0,
  }));

  for (const item of fokus) {
    const bucket = fokusByJurusan[item.jumlah_jurusan - 1];
    if (!bucket) continue;
    bucket.formasi += 1;
    bucket.kebutuhan += item.jumlah;
    if (item.hanya_s1_informatika) bucket.eksklusif += 1;
  }

  const jumlahList = items.map((item) => item.jumlah_jurusan);

  return {
    totalFormasi: items.length,
    totalKebutuhan: items.reduce((sum, item) => sum + item.jumlah, 0),
    totalInstansi: byInstansi.length,
    totalJenisFormasi: byJenis.length,
    totalFokus: fokus.length,
    kebutuhanFokus: fokus.reduce((sum, item) => sum + item.jumlah, 0),
    instansiFokus: new Set(fokus.map((item) => item.instansi)).size,
    totalEksklusif: eksklusif.length,
    kebutuhanEksklusif: eksklusif.reduce((sum, item) => sum + item.jumlah, 0),
    minJurusan: jumlahList.length ? Math.min(...jumlahList) : 0,
    maxJurusan: jumlahList.length ? Math.max(...jumlahList) : 0,
    byInstansi,
    byInstansiKebutuhan,
    byJenis,
    fokusByInstansi: aggregateInstansi(fokus),
    fokusByJurusan,
  };
}

export type NumericDistribution = {
  key: string;
  count: number;
  kebutuhan: number;
};

/** Distribusi jumlah jurusan untuk seluruh formasi (dipakai di ringkasan beranda). */
export function distribusiJurusan(items: StatItem[]): NumericDistribution[] {
  const map = new Map<string, NumericDistribution>();

  for (const item of items) {
    const key =
      item.jumlah_jurusan < 10
        ? `${item.jumlah_jurusan}`
        : item.jumlah_jurusan < 20
          ? "10-19"
          : item.jumlah_jurusan < 40
            ? "20-39"
            : "40+";
    let row = map.get(key);
    if (!row) {
      row = { key, count: 0, kebutuhan: 0 };
      map.set(key, row);
    }
    row.count += 1;
    row.kebutuhan += item.jumlah;
  }

  const order = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10-19", "20-39", "40+"];
  return order
    .filter((key) => map.has(key))
    .map((key) => map.get(key) as NumericDistribution);
}
