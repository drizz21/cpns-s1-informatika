import fs from "node:fs";
import path from "node:path";
import type {
  Dataset,
  Formasi,
  FormasiCardData,
  FormasiSummary,
  StatistikInstansiTerhitung,
  StatistikPelamar,
} from "./types";
import { computeStats, distribusiJurusan, type Stats } from "./stats";
import {
  gabungIrisanInformatika,
  hitungStatistikInstansi,
  hitungStatistikNasional,
  type IrisanInformatika,
  type StatistikInstansiLengkap,
  type StatistikNasional,
} from "./rasio";
import {
  cocokTier,
  hitungTierStats,
  type TierKode,
  type TierStat,
} from "./tier";
import {
  hitungEstimasiFormasi,
  hitungRekomendasi,
  type EstimasiFormasi,
  type FormasiInformatikaRingkas,
  type HasilRekomendasi,
} from "./estimasi";

const DATA_FILE = path.join(process.cwd(), "data", "cpns-2026-s1-informatika.json");
const STATISTIK_FILE = path.join(
  process.cwd(),
  "data",
  "statistik-pelamar-cpns-2026.json",
);

let datasetCache: Dataset | null = null;
let statistikCache: StatistikPelamar | null = null;
let estimasiCache: Map<string, EstimasiFormasi> | null = null;
let rekomendasiCache: HasilRekomendasi | null = null;
let formasiPerInstansiCache: Record<string, FormasiInformatikaRingkas[]> | null = null;

export function getDataset(): Dataset {
  if (datasetCache) return datasetCache;
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  datasetCache = JSON.parse(raw) as Dataset;
  return datasetCache;
}

export function toSummary(item: Formasi): FormasiSummary {
  return {
    id: item.id,
    instansi: item.instansi,
    instansi_singkat: item.instansi_singkat,
    jenis_formasi: item.jenis_formasi,
    jenis_formasi_label: item.jenis_formasi_label,
    jenis_formasi_slug: item.jenis_formasi_slug,
    jabatan_kode: item.jabatan_kode,
    nama_jabatan: item.nama_jabatan,
    group_pendidikan: item.group_pendidikan,
    pendidikan: item.pendidikan,
    jumlah_jurusan: item.jumlah_jurusan,
    fokus_kurang_dari_10: item.fokus_kurang_dari_10,
    hanya_s1_informatika: item.hanya_s1_informatika,
    lokasi_ringkas: item.lokasi_ringkas,
    jumlah: item.jumlah,
    usia_min: item.usia_min,
    usia_max: item.usia_max,
    penghasilan_min: item.penghasilan_min,
    penghasilan_max: item.penghasilan_max,
  };
}

export function getSummaries(): FormasiSummary[] {
  return getDataset().formasi.map(toSummary);
}

/**
 * Ringkasan untuk explorer beranda: tanpa array `pendidikan` agar payload
 * halaman tetap ringan (526 record). Pencarian jurusan tersedia di halaman fokus.
 */
export function getCardSummaries(): FormasiCardData[] {
  return getDataset().formasi.map((item) => {
    const { pendidikan: _pendidikan, ...rest } = toSummary(item);
    void _pendidikan;
    return rest;
  });
}

export function getFokusSummaries(): FormasiSummary[] {
  return getTierSummaries("lt10");
}

/** Ringkasan formasi S-1 Informatika yang masuk tier tertentu (default: < 30 jurusan). */
export function getTierSummaries(tier: TierKode = "lt30"): FormasiSummary[] {
  return getDataset()
    .formasi.filter((item) => cocokTier(item.jumlah_jurusan, tier))
    .map(toSummary);
}

/** Rekap tier < 10, < 20, < 30 jurusan (formasi, kebutuhan, instansi, eksklusif). */
export function getTierStats(): TierStat[] {
  return hitungTierStats(getDataset().formasi);
}

export function getFormasiById(id: string): Formasi | undefined {
  return getDataset().formasi.find((item) => item.id === id);
}

export function getStats(): Stats {
  return computeStats(getSummaries());
}

export function getFokusStats(): Stats {
  return computeStats(getFokusSummaries());
}

export function getDistribusiJurusan() {
  return distribusiJurusan(getSummaries());
}

export function getFormasiTerkait(target: Formasi, limit = 3): FormasiSummary[] {
  const sameInstansi = getDataset().formasi.filter(
    (item) => item.instansi === target.instansi && item.id !== target.id,
  );
  const sorted = [...sameInstansi].sort(
    (a, b) =>
      Number(b.fokus_kurang_dari_10) - Number(a.fokus_kurang_dari_10) ||
      b.jumlah - a.jumlah ||
      a.nama_jabatan.localeCompare(b.nama_jabatan, "id"),
  );
  return sorted.slice(0, limit).map(toSummary);
}

/* ------------------------------------------------------------------ */
/* Statistik pelamar CPNS 2026 per instansi                             */
/* ------------------------------------------------------------------ */

export function getStatistikPelamar(): StatistikPelamar {
  if (statistikCache) return statistikCache;
  const raw = fs.readFileSync(STATISTIK_FILE, "utf8");
  statistikCache = JSON.parse(raw) as StatistikPelamar;
  return statistikCache;
}

export function getStatistikInstansi(): StatistikInstansiTerhitung[] {
  return hitungStatistikInstansi(getStatistikPelamar());
}

/** Irisan S-1 Informatika per nama instansi (formasi, kebutuhan, fokus). */
export function getIrisanInformatika(): Map<string, IrisanInformatika> {
  const map = new Map<string, IrisanInformatika>();
  for (const item of getDataset().formasi) {
    const current = map.get(item.instansi) ?? {
      formasi: 0,
      kebutuhan: 0,
      fokus: 0,
    };
    current.formasi += 1;
    current.kebutuhan += item.jumlah;
    if (item.fokus_kurang_dari_10) current.fokus += 1;
    map.set(item.instansi, current);
  }
  return map;
}

export function getStatistikInstansiLengkap(): StatistikInstansiLengkap[] {
  return gabungIrisanInformatika(
    getStatistikInstansi(),
    getIrisanInformatika(),
  );
}

export function getStatistikNasional(): StatistikNasional {
  return hitungStatistikNasional(getStatistikInstansi());
}

export function getStatistikInstansiByNama(
  nama: string,
): StatistikInstansiTerhitung | null {
  return getStatistikInstansi().find((row) => row.nama === nama) ?? null;
}

/* ------------------------------------------------------------------ */
/* Estimasi per formasi & rekomendasi (model relatif situs ini)         */
/* ------------------------------------------------------------------ */

/** Estimasi rasio submit relatif untuk 526 formasi (bukan data resmi BKN). */
export function getEstimasiFormasi(): Map<string, EstimasiFormasi> {
  if (estimasiCache) return estimasiCache;
  estimasiCache = hitungEstimasiFormasi(
    getDataset().formasi,
    getStatistikInstansi(),
    getStatistikPelamar().kategori.ambang,
  );
  return estimasiCache;
}

export function getEstimasiFormasiById(id: string): EstimasiFormasi | null {
  return getEstimasiFormasi().get(id) ?? null;
}

/** 30 formasi rekomendasi + ringkasan (lihat src/lib/estimasi.ts untuk modelnya). */
export function getRekomendasiFormasi(): HasilRekomendasi {
  if (rekomendasiCache) return rekomendasiCache;
  rekomendasiCache = hitungRekomendasi(
    getDataset().formasi,
    getEstimasiFormasi(),
    getStatistikPelamar().kategori.ambang,
  );
  return rekomendasiCache;
}

/**
 * Daftar formasi S-1 Informatika per nama instansi, diurutkan dari estimasi
 * rasio paling longgar. Dipakai panel "daftar formasi" di tabel rasio instansi.
 */
export function getFormasiInformatikaPerInstansi(): Record<
  string,
  FormasiInformatikaRingkas[]
> {
  if (formasiPerInstansiCache) return formasiPerInstansiCache;
  const estimasi = getEstimasiFormasi();
  const map: Record<string, FormasiInformatikaRingkas[]> = {};

  for (const item of getDataset().formasi) {
    const est = estimasi.get(item.id);
    const ringkas: FormasiInformatikaRingkas = {
      id: item.id,
      nama_jabatan: item.nama_jabatan,
      jenis_formasi: item.jenis_formasi,
      jenis_formasi_label: item.jenis_formasi_label,
      jenis_formasi_slug: item.jenis_formasi_slug,
      lokasi_ringkas: item.lokasi_ringkas,
      jumlah: item.jumlah,
      jumlah_jurusan: item.jumlah_jurusan,
      fokus_kurang_dari_10: item.fokus_kurang_dari_10,
      hanya_s1_informatika: item.hanya_s1_informatika,
      estRasioBulat: est?.estRasioBulat ?? null,
      estKategori: est?.estKategori ?? null,
      estKategoriLabel: est?.estKategoriLabel ?? null,
    };
    if (map[item.instansi]) map[item.instansi].push(ringkas);
    else map[item.instansi] = [ringkas];
  }

  for (const list of Object.values(map)) {
    list.sort(
      (a, b) =>
        (a.estRasioBulat ?? Number.MAX_SAFE_INTEGER) -
          (b.estRasioBulat ?? Number.MAX_SAFE_INTEGER) ||
        b.jumlah - a.jumlah ||
        a.nama_jabatan.localeCompare(b.nama_jabatan, "id") ||
        a.id.localeCompare(b.id),
    );
  }

  formasiPerInstansiCache = map;
  return formasiPerInstansiCache;
}
