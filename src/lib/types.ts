export type Persyaratan = {
  nama: string;
  wajib: boolean;
  khusus: string | null;
  tambahan: boolean;
  catatan: string | null;
};

export type Formasi = {
  id: string;
  instansi: string;
  instansi_singkat: string;
  jenis_pengadaan: string;
  jenis_formasi: string;
  jenis_formasi_label: string;
  jenis_formasi_slug: string;
  periode: number;
  jabatan_kode: string;
  nama_jabatan: string;
  nama_jabatan_resmi: string;
  group_pendidikan: string;
  pendidikan: string[];
  jumlah_jurusan: number;
  s1_informatika: boolean;
  fokus_kurang_dari_10: boolean;
  hanya_s1_informatika: boolean;
  lokasi_formasi_resmi: string;
  lokasi_path: string[];
  lokasi_ringkas: string;
  jumlah: number;
  usia_min: number | null;
  usia_max: number | null;
  jobdesc: string | null;
  penghasilan_min: number | null;
  penghasilan_max: number | null;
  is_butuh_str: boolean;
  persyaratan: Persyaratan[];
};

export type FormasiSummary = Pick<
  Formasi,
  | "id"
  | "instansi"
  | "instansi_singkat"
  | "jenis_formasi"
  | "jenis_formasi_label"
  | "jenis_formasi_slug"
  | "jabatan_kode"
  | "nama_jabatan"
  | "group_pendidikan"
  | "pendidikan"
  | "jumlah_jurusan"
  | "fokus_kurang_dari_10"
  | "hanya_s1_informatika"
  | "lokasi_ringkas"
  | "jumlah"
  | "usia_min"
  | "usia_max"
  | "penghasilan_min"
  | "penghasilan_max"
>;

/**
 * Data ringkas untuk kartu formasi. `pendidikan` dibuat opsional agar beranda
 * bisa mengirim 526 formasi tanpa daftar jurusan (payload jauh lebih kecil);
 * halaman fokus tetap mengirim daftar jurusan lengkap untuk ditampilkan.
 */
export type FormasiCardData = Omit<FormasiSummary, "pendidikan"> & {
  pendidikan?: string[];
};

export type DatasetMeta = {
  schema_version: number;
  judul: string;
  tahun: number;
  event: {
    id: string;
    nama: string;
  };
  sumber: {
    nama: string;
    portal: string;
    api_event: string;
    api_formasi: string;
  };
  diambil_pada: string;
  kriteria: {
    jenis_pengadaan: string;
    pendidikan: string;
    fokus_maks_jurusan: number;
    definisi_jumlah_jurusan: string;
    definisi_fokus: string;
    definisi_eksklusif: string;
  };
  ringkasan: {
    total_formasi_cpns_nasional: number;
    total_formasi_s1_informatika: number;
    total_kebutuhan_s1_informatika: number;
    jumlah_instansi: number;
    jumlah_jenis_formasi: number;
    total_formasi_fokus: number;
    total_kebutuhan_fokus: number;
    jumlah_instansi_fokus: number;
    total_formasi_eksklusif: number;
  };
};

export type Dataset = {
  meta: DatasetMeta;
  formasi: Formasi[];
};

/* ------------------------------------------------------------------ */
/* Statistik pelamar CPNS 2026 per instansi (data rilis BKN)           */
/* ------------------------------------------------------------------ */

export type StatistikRiwayatInstansi = {
  tanggal: string;
  pelamar: number;
  submit: number;
};

export type StatistikInstansi = {
  nama: string;
  singkat: string;
  pelamar: number;
  submit: number;
  kebutuhan: number;
  riwayat?: StatistikRiwayatInstansi[];
};

export type StatistikKategori = {
  kode: string;
  label: string;
  min: number;
  max: number | null;
  keterangan: string;
};

export type StatistikRiwayat = {
  tanggal: string;
  label: string;
  instansi: number;
  pelamar: number;
  submit: number;
};

export type StatistikPelamar = {
  schema_version: number;
  judul: string;
  tahun: number;
  sumber: {
    nama: string;
    kanal: string;
    url_kanal: string;
    kebutuhan_nama: string;
    api_formasi: string;
    portal: string;
    catatan: string;
  };
  snapshot: {
    waktu: string;
    label: string;
    catatan: string;
  };
  definisi: {
    pelamar: string;
    submit: string;
    kebutuhan: string;
    rasio_pelamar: string;
    rasio_submit: string;
    persen_submit: string;
  };
  kategori: {
    catatan: string;
    ambang: StatistikKategori[];
  };
  ringkasan: {
    instansi: number;
    pelamar: number;
    submit: number;
    kebutuhan: number;
  };
  instansi: StatistikInstansi[];
  riwayat: StatistikRiwayat[];
  jadwal: {
    pendaftaran_tutup: string;
    label: string;
    catatan: string;
    hasil_seleksi_administrasi: string;
    catatan_hasil: string;
    sumber_url: string;
  };
  belum_ada_data: Array<{ nama: string; singkat: string; catatan: string }>;
  konteks: {
    total_formasi_cpns_nasional_2026: number;
    catatan: string;
  };
  tautan_pendukung: Array<{ nama: string; url: string }>;
};

/** Baris instansi yang sudah dihitung rasio dan kategorinya. */
export type StatistikInstansiTerhitung = StatistikInstansi & {
  rasioPelamar: number;
  rasioSubmit: number;
  persenSubmit: number;
  kategori: string;
  kategoriLabel: string;
};
