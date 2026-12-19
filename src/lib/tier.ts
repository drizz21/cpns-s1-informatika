/**
 * Tier (tingkat kekhususan) berdasarkan jumlah pilihan jurusan pada satu formasi.
 * Semua tier dihitung dari `jumlah_jurusan` (banyak token pendidikan unik di data
 * resmi SSCASN), tetap hanya untuk formasi yang mencantumkan `S-1 INFORMATIKA`.
 */

export type TierKode = "lt10" | "lt20" | "lt30";

export type TierInfo = {
  kode: TierKode;
  batas: number;
  label: string;
  labelPendek: string;
  rentang: string;
  deskripsi: string;
};

export const TIER_LIST: TierInfo[] = [
  {
    kode: "lt10",
    batas: 10,
    label: "< 10 jurusan",
    labelPendek: "< 10",
    rentang: "1–9 jurusan",
    deskripsi: "Paling terarah",
  },
  {
    kode: "lt20",
    batas: 20,
    label: "< 20 jurusan",
    labelPendek: "< 20",
    rentang: "1–19 jurusan",
    deskripsi: "Lebih luas",
  },
  {
    kode: "lt30",
    batas: 30,
    label: "< 30 jurusan",
    labelPendek: "< 30",
    rentang: "1–29 jurusan",
    deskripsi: "Paling luas",
  },
];

const TIER_MAP: Record<TierKode, TierInfo> = {
  lt10: TIER_LIST[0],
  lt20: TIER_LIST[1],
  lt30: TIER_LIST[2],
};

export function infoTier(kode: TierKode): TierInfo {
  return TIER_MAP[kode];
}

/** Tier paling ketat yang memuat sejumlah jurusan, atau null bila >= 30. */
export function tierJurusan(jumlahJurusan: number): TierKode | null {
  if (!Number.isFinite(jumlahJurusan) || jumlahJurusan < 1) return null;
  if (jumlahJurusan < 10) return "lt10";
  if (jumlahJurusan < 20) return "lt20";
  if (jumlahJurusan < 30) return "lt30";
  return null;
}

export function cocokTier(jumlahJurusan: number, tier: TierKode): boolean {
  return jumlahJurusan >= 1 && jumlahJurusan < TIER_MAP[tier].batas;
}

/** Label pendek tier untuk badge di kartu. */
export function tierLabel(tier: TierKode): string {
  if (tier === "lt10") return "Fokus < 10 jurusan";
  if (tier === "lt20") return "< 20 jurusan";
  return "< 30 jurusan";
}

export type TierStat = {
  kode: TierKode;
  batas: number;
  label: string;
  rentang: string;
  formasi: number;
  kebutuhan: number;
  instansi: number;
  eksklusif: number;
};

type TierItem = {
  jumlah_jurusan: number;
  jumlah: number;
  instansi: string;
  hanya_s1_informatika: boolean;
};

/** Rekap jumlah formasi, kebutuhan, dan instansi untuk tiap tier. */
export function hitungTierStats(items: TierItem[]): TierStat[] {
  return TIER_LIST.map((info) => {
    const rows = items.filter((item) => cocokTier(item.jumlah_jurusan, info.kode));
    return {
      kode: info.kode,
      batas: info.batas,
      label: info.label,
      rentang: info.rentang,
      formasi: rows.length,
      kebutuhan: rows.reduce((sum, item) => sum + item.jumlah, 0),
      instansi: new Set(rows.map((item) => item.instansi)).size,
      eksklusif: rows.filter((item) => item.hanya_s1_informatika).length,
    };
  });
}
