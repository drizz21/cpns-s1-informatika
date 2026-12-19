const numberFormatter = new Intl.NumberFormat("id-ID");

export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

export function formatRupiah(value: number): string {
  return `Rp ${numberFormatter.format(value)}`;
}

export function formatRupiahRange(
  min: number | null,
  max: number | null,
): string {
  if (min == null && max == null) return "Tidak dicantumkan";
  if (min != null && max != null) {
    if (min === max) return formatRupiah(min);
    return `${formatRupiah(min)} – ${formatRupiah(max)}`;
  }
  return formatRupiah((min ?? max) as number);
}

export function formatUsia(min: number | null, max: number | null): string {
  if (min == null && max == null) return "Tidak dicantumkan";
  if (min != null && max != null) {
    return min === max ? `${min} tahun` : `${min}–${max} tahun`;
  }
  return `${min ?? max} tahun`;
}

/** Rasio 1 desimal dengan koma Indonesia, mis. "155,8 : 1". */
export function formatRasio(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "-";
  const rounded = value.toFixed(digits).replace(".", ",");
  return `${rounded} : 1`;
}

/** Angka 1 desimal dengan koma Indonesia, mis. "60,7". */
export function formatDesimal(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "-";
  return value.toFixed(digits).replace(".", ",");
}

/** Persentase 1 desimal, mis. "60,7%". */
export function formatPersen(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "-";
  return `${formatDesimal(value, digits)}%`;
}

export function formatTanggal(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

export function formatTanggalWaktu(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return `${new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  }).format(date)} WIB`;
}

export function jenisBadgeClass(slug: string): string {
  switch (slug) {
    case "umum":
      return "border-[#bdd8b3] bg-[#e7f2df] text-[#214c30]";
    case "penyandang-disabilitas":
      return "border-[#b7d6e7] bg-[#e3f0f8] text-[#1c4b69]";
    case "putra-putri-papua":
      return "border-[#eccb9d] bg-[#fbebd5] text-[#75460f]";
    case "lulusan-terbaik":
      return "border-[#d6bde6] bg-[#f0e4f8] text-[#572d74]";
    default:
      return "border-line bg-white/70 text-ink-soft";
  }
}

export function jenisDotClass(slug: string): string {
  switch (slug) {
    case "umum":
      return "bg-[#3f7a4d]";
    case "penyandang-disabilitas":
      return "bg-[#3c82ad]";
    case "putra-putri-papua":
      return "bg-[#c98425]";
    case "lulusan-terbaik":
      return "bg-[#8a55ad]";
    default:
      return "bg-moss";
  }
}

/** Huruf awal kapital untuk label jenis formasi yang berasal dari API. */
export function labelJenisFormasi(value: string): string {
  if (value === "UMUM") return "Umum";
  if (value === "PENYANDANG DISABILITAS") return "Penyandang Disabilitas";
  if (value === "PUTRA/PUTRI PAPUA") return "Putra/Putri Papua";
  if (value === "LULUSAN TERBAIK") return "Lulusan Terbaik";
  return value;
}

/** Gaya badge untuk kategori keketatan (klasifikasi situs ini, bukan resmi BKN). */
export function kategoriBadgeClass(kode: string): string {
  switch (kode) {
    case "longgar":
      return "border-[#bdd8b3] bg-[#e7f2df] text-[#214c30]";
    case "moderat":
      return "border-[#b7d6e7] bg-[#e3f0f8] text-[#1c4b69]";
    case "ketat":
      return "border-[#eccb9d] bg-[#fbebd5] text-[#75460f]";
    case "sangat-ketat":
      return "border-[#f0c3b3] bg-[#fbe4dc] text-[#8a2f12]";
    default:
      return "border-line bg-white/70 text-ink-soft";
  }
}

export function kategoriDotClass(kode: string): string {
  switch (kode) {
    case "longgar":
      return "bg-[#3f7a4d]";
    case "moderat":
      return "bg-[#3c82ad]";
    case "ketat":
      return "bg-[#c98425]";
    case "sangat-ketat":
      return "bg-[#c14e28]";
    default:
      return "bg-moss";
  }
}

export function kategoriBarClass(kode: string): string {
  switch (kode) {
    case "longgar":
      return "bg-[#4f8f5f]";
    case "moderat":
      return "bg-[#4a93bd]";
    case "ketat":
      return "bg-[#d29338]";
    case "sangat-ketat":
      return "bg-[#c9582f]";
    default:
      return "bg-moss";
  }
}
