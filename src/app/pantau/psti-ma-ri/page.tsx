import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  CalendarClock,
  Calculator,
  Check,
  ChevronRight,
  CircleAlert,
  ExternalLink,
  Gauge,
  GraduationCap,
  Info,
  Landmark,
  MapPin,
  ShieldCheck,
  Target,
  TrendingUp,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react";
import {
  getEstimasiFormasiById,
  getFormasiById,
  getRekomendasiFormasi,
  getStatistikInstansi,
  getStatistikPelamar,
} from "@/lib/data";
import { bulat1, hitungPersen } from "@/lib/rasio";
import {
  formatDesimal,
  formatNumber,
  formatPersen,
  formatRasio,
  formatRupiahRange,
  formatUsia,
  kategoriBadgeClass,
  kategoriDotClass,
} from "@/lib/format";

const PSTI_ID = "71048d33-626f-4f08-a5a0-8adad177fdb1";
const DISABILITAS_ID = "c138c62d-efc9-4264-a447-b9cb74c36948";

export function generateMetadata(): Metadata {
  const stat = getStatistikPelamar();
  const ma = getStatistikInstansi().find((row) => row.singkat === "MA RI");
  const description = `Pemantau formasi Penata Kelola Sistem dan Teknologi Informasi (JP4291350) Mahkamah Agung RI: 632 kursi, 6 jurusan. Angka resmi BKN ${stat.snapshot.label} untuk MA RI (${formatNumber(ma?.pelamar ?? 0)} pelamar, ${formatNumber(ma?.submit ?? 0)} submit) plus estimasi pangsa formasi yang berlabel jelas sebagai model situs, bukan resmi BKN.`;
  return {
    title: "Pantau Formasi PSTI Mahkamah Agung RI - Pelamar & Submit CPNS 2026",
    description,
    alternates: { canonical: "/pantau/psti-ma-ri/" },
    openGraph: {
      title:
        "Pantau Formasi PSTI Mahkamah Agung RI - Pelamar & Submit CPNS 2026",
      description:
        "632 kursi, 6 jurusan, kode JP4291350. Angka resmi BKN untuk MA RI dan estimasi pangsa formasi yang berlabel estimasi.",
      type: "article",
    },
  };
}

function labelRilis(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const tanggal = new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(date);
  const jam = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  }).format(date);
  return `${tanggal}, ${jam} WIB`;
}

function tanggalPendek(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    timeZone: "Asia/Jakarta",
  }).format(date);
}

function Metrik({
  icon,
  label,
  value,
  sub,
  accent = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={[
        "relative flex min-h-[136px] flex-col overflow-hidden rounded-[22px] border p-4 sm:p-5",
        accent
          ? "border-ink bg-ink text-cream shadow-[0_24px_44px_-30px_rgba(16,42,34,0.85)]"
          : "border-ink/10 bg-cream text-ink shadow-card",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={[
            "font-mono text-[9px] font-bold uppercase tracking-[0.16em]",
            accent ? "text-lime" : "text-moss",
          ].join(" ")}
        >
          {label}
        </span>
        <span
          className={accent ? "text-lime/80" : "text-moss"}
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <p
        className={[
          "mt-3 font-display text-[2.2rem] leading-[0.9] tracking-[-0.02em] sm:text-[2.5rem]",
          accent ? "text-lime" : "text-ink",
        ].join(" ")}
      >
        {value}
      </p>
      <p
        className={[
          "mt-2 text-[11px] font-semibold leading-snug",
          accent ? "text-cream/60" : "text-ink-soft",
        ].join(" ")}
      >
        {sub}
      </p>
    </div>
  );
}

export default function PantauPstiMaRiPage() {
  const stat = getStatistikPelamar();
  const semua = getStatistikInstansi();
  const ma = semua.find((row) => row.singkat === "MA RI");
  const formasi = getFormasiById(PSTI_ID);
  const estimasi = getEstimasiFormasiById(PSTI_ID);
  const saudara = getFormasiById(DISABILITAS_ID);
  const estimasiSaudara = getEstimasiFormasiById(DISABILITAS_ID);
  const rekomendasiCount = getRekomendasiFormasi().ringkasan.total;

  if (!ma || !formasi || !estimasi) notFound();

  const jadwal = stat.jadwal;
  const nasionalPelamar = semua.reduce((sum, row) => sum + row.pelamar, 0);
  const nasionalSubmit = semua.reduce((sum, row) => sum + row.submit, 0);
  const belumSubmit = ma.pelamar - ma.submit;
  const persenSubmit = hitungPersen(ma.submit, ma.pelamar);
  const persenBelum = hitungPersen(belumSubmit, ma.pelamar);

  const peringkatPelamar =
    [...semua].sort((a, b) => b.pelamar - a.pelamar).findIndex((r) => r.singkat === "MA RI") + 1;
  const peringkatRasioSubmit =
    [...semua].sort((a, b) => b.rasioSubmit - a.rasioSubmit).findIndex((r) => r.singkat === "MA RI") + 1;

  const riwayat = ma.riwayat ?? [];
  const pertama = riwayat[0];
  const terakhir = riwayat[riwayat.length - 1];
  const sebelumnya = riwayat[riwayat.length - 2];
  const maxPelamar = Math.max(...riwayat.map((row) => row.pelamar), 1);

  const faktor = estimasi.faktorRelatif ?? 0;
  const estPelamarRasio = bulat1(estimasi.rasioPelamarInstansi * faktor);
  const mjqFormasi = formasi.jumlah_jurusan / formasi.jumlah;

  const sumberBkn = stat.tautan_pendukung.find((item) =>
    /instagram/i.test(item.url),
  );

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div
          aria-hidden="true"
          className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-40 h-[520px] w-[520px] rounded-full bg-lime/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-coral/10 blur-[100px]"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-7 md:px-8 md:pb-20 md:pt-10">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/45"
          >
            <Link href="/" className="transition-colors hover:text-lime">
              Beranda
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link
              href="/rasio-pelamar/"
              className="transition-colors hover:text-lime"
            >
              Rasio pelamar
            </Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-cream/80">Pantau PSTI · MA RI</span>
          </nav>

          <div className="mt-9 grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
            <div className="animate-rise">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                  <Target size={12} strokeWidth={2.6} aria-hidden="true" />
                  Pemantau formasi pilihan
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.06] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-cream/70">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-lime"
                    aria-hidden="true"
                  />
                  Data resmi BKN {stat.snapshot.label}
                </span>
              </div>

              <h1 className="mt-6 text-balance text-[2.35rem] font-extrabold leading-[1.03] tracking-[-0.04em] text-cream sm:text-[3.1rem] lg:text-[3.55rem]">
                Penata Kelola Sistem dan{" "}
                <span className="font-display text-[1.06em] font-normal italic leading-[0.95] tracking-[-0.025em] text-lime">
                  Teknologi Informasi.
                </span>
              </h1>

              <div className="mt-5 space-y-2.5">
                <p className="flex items-start gap-2.5 text-sm font-bold leading-snug text-cream">
                  <Building2
                    size={17}
                    className="mt-0.5 shrink-0 text-lime/80"
                    aria-hidden="true"
                  />
                  <span>
                    Mahkamah Agung RI
                    <span className="ml-2 rounded-md bg-cream/10 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-cream/70">
                      MA RI
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-cream/65">
                  <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-lime/80"
                    aria-hidden="true"
                  />
                  <span>{formasi.lokasi_ringkas}</span>
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  { icon: <Landmark size={12} aria-hidden="true" />, text: formasi.jabatan_kode },
                  { icon: <Users size={12} aria-hidden="true" />, text: `${formatNumber(formasi.jumlah)} kursi` },
                  { icon: <GraduationCap size={12} aria-hidden="true" />, text: `${formasi.jumlah_jurusan} jurusan · fokus < 10` },
                  { icon: <CalendarClock size={12} aria-hidden="true" />, text: `Usia ${formatUsia(formasi.usia_min, formasi.usia_max)}` },
                  { icon: <Wallet size={12} aria-hidden="true" />, text: formatRupiahRange(formasi.penghasilan_min, formasi.penghasilan_max) },
                ].map((chip) => (
                  <span
                    key={chip.text}
                    className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/[0.06] px-3 py-1.5 text-[11px] font-bold text-cream/85"
                  >
                    <span className="text-lime/80">{chip.icon}</span>
                    {chip.text}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href={`/formasi/${formasi.id}/`}
                  className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-lime px-6 text-sm font-bold text-ink transition-colors hover:bg-lime-soft active:scale-[0.98]"
                >
                  Lihat detail formasi
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={14} strokeWidth={2.6} aria-hidden="true" />
                  </span>
                </Link>
                <a
                  href="#riwayat"
                  className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-sm font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10 active:scale-[0.98]"
                >
                  Lihat riwayat MA RI
                  <ArrowDown size={14} strokeWidth={2.6} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[460px] animate-rise [animation-delay:140ms] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -rotate-1 rounded-[34px] border border-cream/10"
              />
              <div className="relative rounded-[28px] border border-cream/10 bg-cream p-5 text-ink shadow-[0_44px_80px_-40px_rgba(0,0,0,0.75)] sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                    Angka resmi MA RI
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#3f8a52]"
                      aria-hidden="true"
                    />
                    {stat.snapshot.label}
                  </span>
                </div>

                <div className="mt-5 flex items-end gap-3">
                  <span className="font-display text-[4.8rem] leading-[0.74] tracking-[-0.03em] text-ink sm:text-[5.4rem]">
                    {formatRasio(bulat1(ma.rasioSubmit)).replace(" : 1", "")}
                  </span>
                  <span className="pb-1.5">
                    <span className="block text-sm font-extrabold leading-snug text-ink">
                      submit
                      <br />
                      per kursi
                    </span>
                    <span className="mt-0.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-moss">
                      rasio resmi instansi
                    </span>
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-ink bg-ink p-4 text-cream">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-lime">
                        Pelamar
                      </span>
                      <Users size={14} className="text-lime/80" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-display text-[2rem] leading-[0.9] tracking-[-0.02em] text-lime">
                      {formatNumber(ma.pelamar)}
                    </p>
                    <p className="mt-1.5 text-[10px] font-semibold leading-snug text-cream/60">
                      {formatRasio(bulat1(ma.rasioPelamar))} pelamar/kursi
                    </p>
                  </div>
                  <div className="rounded-2xl border border-ink/10 bg-paper/60 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                        Submit
                      </span>
                      <UserCheck size={14} className="text-moss" aria-hidden="true" />
                    </div>
                    <p className="mt-2 font-display text-[2rem] leading-[0.9] tracking-[-0.02em] text-ink">
                      {formatNumber(ma.submit)}
                    </p>
                    <p className="mt-1.5 text-[10px] font-semibold leading-snug text-ink-soft">
                      {formatPersen(persenSubmit)} dari pelamar
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2 border-t border-ink/10 pt-4 text-[11px] leading-relaxed text-ink-soft">
                  <CircleAlert
                    size={14}
                    className="mt-0.5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  <span>
                    Angka resmi BKN ini untuk{" "}
                    <strong className="font-bold text-ink">
                      seluruh formasi Mahkamah Agung RI
                    </strong>{" "}
                    (kebutuhan {formatNumber(ma.kebutuhan)} kursi), bukan khusus
                    formasi 632 kursi ini.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Jadwal perpanjangan                                               */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink/10 bg-lime-soft/70">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <p className="flex items-start gap-2.5 text-[13px] font-semibold leading-snug text-ink">
            <CalendarClock size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              Pendaftaran CPNS 2026 diperpanjang ke{" "}
              <strong className="font-extrabold">{jadwal.label}</strong>. Hasil
              seleksi administrasi tetap {jadwal.hasil_seleksi_administrasi}.
            </span>
          </p>
          <a
            href={jadwal.sumber_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink underline decoration-ink/30 underline-offset-2 hover:decoration-ink"
          >
            Sumber: BKN
            <ExternalLink size={12} aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Angka resmi instansi                                              */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink/10 bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                Resmi BKN · per instansi
              </p>
              <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
                Kondisi Mahkamah Agung RI{" "}
                <span className="font-display font-normal italic text-ink-soft">
                  per {stat.snapshot.label}.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
              Semua angka di bagian ini disalin dari rilis resmi BKN. BKN hanya
              merilis pelamar dan submit per instansi, belum per formasi.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <Metrik
              accent
              icon={<Users size={16} strokeWidth={2.2} />}
              label="Pelamar MA RI"
              value={formatNumber(ma.pelamar)}
              sub={`Peringkat ${peringkatPelamar} dari ${semua.length} instansi · ${formatRasio(bulat1(ma.rasioPelamar))} pelamar/kursi`}
            />
            <Metrik
              icon={<UserCheck size={16} strokeWidth={2.2} />}
              label="Sudah submit"
              value={formatNumber(ma.submit)}
              sub={`${formatPersen(persenSubmit)} dari pelamar MA RI`}
            />
            <Metrik
              icon={<CircleAlert size={16} strokeWidth={2.2} />}
              label="Belum submit"
              value={formatNumber(belumSubmit)}
              sub={`${formatPersen(persenBelum)} dari pelamar · belum tuntas di SSCASN`}
            />
            <Metrik
              icon={<Target size={16} strokeWidth={2.2} />}
              label="Kebutuhan MA RI"
              value={formatNumber(ma.kebutuhan)}
              sub="kursi CPNS MA RI (seluruh formasi, resmi SSCASN)"
            />
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-6">
            <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                    <Gauge size={17} className="text-moss" aria-hidden="true" />
                    Rasio resmi MA RI
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                    Dihitung dari angka resmi BKN dibagi kebutuhan tetap MA RI.
                  </p>
                </div>
                <span
                  className={[
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
                    kategoriBadgeClass(ma.kategori),
                  ].join(" ")}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(ma.kategori)}`}
                    aria-hidden="true"
                  />
                  {ma.kategoriLabel}
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-ink p-4 text-cream">
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-lime">
                    Rasio submit
                  </p>
                  <p className="mt-1.5 font-mono text-[1.55rem] font-bold leading-none text-lime">
                    {formatRasio(bulat1(ma.rasioSubmit))}
                  </p>
                  <p className="mt-2 text-[10px] leading-snug text-cream/55">
                    {formatNumber(ma.submit)} submit ÷ {formatNumber(ma.kebutuhan)} kursi
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-paper/60 p-4">
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-moss">
                    Rasio pelamar
                  </p>
                  <p className="mt-1.5 font-mono text-[1.55rem] font-bold leading-none text-ink">
                    {formatRasio(bulat1(ma.rasioPelamar))}
                  </p>
                  <p className="mt-2 text-[10px] leading-snug text-ink-soft">
                    {formatNumber(ma.pelamar)} pelamar ÷ {formatNumber(ma.kebutuhan)} kursi
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-paper/60 p-4">
                  <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-moss">
                    Peringkat rasio submit
                  </p>
                  <p className="mt-1.5 font-mono text-[1.55rem] font-bold leading-none text-ink">
                    {peringkatRasioSubmit}
                    <span className="text-sm font-semibold text-moss">
                      /{semua.length}
                    </span>
                  </p>
                  <p className="mt-2 text-[10px] leading-snug text-ink-soft">
                    urut rasio submit tertinggi di 23 instansi rilis BKN
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-ink-soft">
                  <span>
                    <strong className="font-bold text-ink">
                      {formatNumber(ma.submit)}
                    </strong>{" "}
                    sudah submit
                  </span>
                  <span>
                    <strong className="font-bold text-ink">
                      {formatNumber(belumSubmit)}
                    </strong>{" "}
                    belum submit
                  </span>
                </div>
                <div
                  className="mt-2 flex h-3 w-full overflow-hidden rounded-full bg-ink/10"
                  role="img"
                  aria-label={`${formatNumber(ma.submit)} dari ${formatNumber(ma.pelamar)} pelamar MA RI sudah submit (${formatPersen(persenSubmit)})`}
                >
                  <span
                    className="block h-full bg-lime-deep"
                    style={{ width: `${persenSubmit}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-ink-soft">
                  {formatPersen(persenSubmit)} pelamar MA RI sudah menuntaskan
                  pendaftaran; {formatPersen(persenBelum)} masih berupa pilihan
                  formasi yang belum di-submit.
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-paper/55 px-4 py-3.5 text-[12px] leading-relaxed text-ink-soft">
                <Info size={14} className="mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                <p>
                  Kategori <strong className="font-bold text-ink">{ma.kategoriLabel}</strong>{" "}
                  adalah klasifikasi situs ini (ambang rasio submit 1 desimal),
                  bukan kategori resmi BKN. Rasio instansi bukan peluang lulus
                  dan bukan persaingan satu formasi.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-5">
              <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-6">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  Konteks nasional · {stat.snapshot.label}
                </p>
                <dl className="mt-4 space-y-3">
                  {[
                    { label: "Pelamar nasional", value: formatNumber(nasionalPelamar) },
                    { label: "Submit nasional", value: formatNumber(nasionalSubmit) },
                    { label: "Porsi pelamar MA RI", value: formatPersen(hitungPersen(ma.pelamar, nasionalPelamar)) },
                    { label: "Porsi submit MA RI", value: formatPersen(hitungPersen(ma.submit, nasionalSubmit)) },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-3 border-b border-ink/10 pb-3 last:border-0 last:pb-0"
                    >
                      <dt className="text-[12px] text-ink-soft">{row.label}</dt>
                      <dd className="font-mono text-[13px] font-bold text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
                  MA RI menyumbang {formatPersen(hitungPersen(ma.pelamar, nasionalPelamar))}{" "}
                  pelamar dan {formatPersen(hitungPersen(ma.submit, nasionalSubmit))}{" "}
                  submit dari total 23 instansi di rilis BKN ini.
                </p>
                <Link
                  href="/rasio-pelamar/"
                  className="underline-sweep mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-ink"
                >
                  Bandingkan dengan 22 instansi lain
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </div>

              <div className="rounded-[28px] border border-ink/10 bg-paper-deep/55 p-5 sm:p-6">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  Yang belum dirilis BKN
                </p>
                <p className="mt-3 text-[13px] leading-[1.75] text-ink-soft">
                  Tidak ada angka resmi pelamar, submit, atau rasio untuk formasi
                  632 kursi ini secara terpisah. BKN juga tidak menyediakan
                  endpoint statistik pelamar di API portal rekrutmen. Karena itu
                  bagian berikutnya adalah{" "}
                  <strong className="font-bold text-ink">estimasi model situs</strong>,
                  bukan data resmi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Estimasi pangsa formasi                                           */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7a33e]/50 bg-amber-soft px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a5a14]">
                <Calculator size={12} aria-hidden="true" />
                Estimasi model situs · bukan resmi BKN
              </span>
              <h2 className="mt-4 max-w-[42rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
                Perkiraan pangsa formasi{" "}
                <span className="font-display font-normal italic text-ink-soft">
                  632 kursi.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
              Memakai rasio submit resmi MA RI yang diskalakan dengan kepadatan
              pilihan jurusan formasi ini dibanding rata-rata formasi S-1
              Informatika MA RI.
            </p>
          </div>

          <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6">
            <div className="relative overflow-hidden rounded-[28px] bg-ink p-5 text-cream shadow-[0_36px_70px_-42px_rgba(16,42,34,0.85)] sm:p-7">
              <div
                aria-hidden="true"
                className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-lime/15 blur-3xl"
              />
              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                    Estimasi rasio submit formasi
                  </span>
                  <span className="rounded-full border border-[#e7a33e]/50 bg-amber-soft px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-[#8a5a14]">
                    Estimasi
                  </span>
                </div>

                <p className="mt-5 font-display text-[4.6rem] leading-[0.78] tracking-[-0.03em] text-lime sm:text-[5.4rem]">
                  {formatRasio(estimasi.estRasioBulat ?? 0).replace(" : 1", "")}
                </p>
                <p className="mt-3 text-sm font-bold text-cream">
                  estimasi submit per kursi
                  <span className="ml-2 rounded-md bg-cream/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-cream/70">
                    ≈ {formatRasio(estimasi.estRasioBulat ?? 0)}
                  </span>
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  <span
                    className={[
                      "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
                      kategoriBadgeClass(estimasi.estKategori ?? ""),
                    ].join(" ")}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(estimasi.estKategori ?? "")}`}
                      aria-hidden="true"
                    />
                    {estimasi.estKategoriLabel} · kategori situs
                  </span>
                  <span className="rounded-full border border-cream/15 bg-cream/[0.06] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-cream/60">
                    {formasi.jumlah_jurusan} jurusan · {formatNumber(formasi.jumlah)} kursi
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-cream/10 bg-cream/[0.06] p-4">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-cream/45">
                      Estimasi rasio pelamar
                    </p>
                    <p className="mt-1.5 font-mono text-[1.35rem] font-bold leading-none text-cream">
                      ≈ {formatRasio(estPelamarRasio)}
                    </p>
                    <p className="mt-1.5 text-[10px] leading-snug text-cream/50">
                      pelamar per kursi (estimasi)
                    </p>
                  </div>
                  <div className="rounded-2xl border border-cream/10 bg-cream/[0.06] p-4">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-cream/45">
                      Faktor relatif jurusan
                    </p>
                    <p className="mt-1.5 font-mono text-[1.35rem] font-bold leading-none text-cream">
                      {formatDesimal(faktor, 2)}×
                    </p>
                    <p className="mt-1.5 text-[10px] leading-snug text-cream/50">
                      dibanding rata-rata S-1 Informatika MA RI
                    </p>
                  </div>
                </div>

                <p className="mt-5 flex items-start gap-2 border-t border-cream/10 pt-4 text-[11px] leading-relaxed text-cream/55">
                  <CircleAlert
                    size={14}
                    className="mt-0.5 shrink-0 text-lime"
                    aria-hidden="true"
                  />
                  <span>
                    Estimasi ini <strong className="font-bold text-cream">bukan</strong>{" "}
                    jumlah pelamar sebenarnya, bukan peluang lulus, dan bukan
                    angka resmi BKN. Bisa meleset jauh dari kenyataan.
                  </span>
                </p>
              </div>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                    <Calculator size={17} className="text-moss" aria-hidden="true" />
                    Rincian hitungan
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                    Semua masukan berasal dari data resmi BKN dan SSCASN; hanya
                    cara menggabungkannya yang merupakan model situs.
                  </p>
                </div>
                <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                  Model relatif
                </span>
              </div>

              <div className="mt-5 rounded-2xl bg-ink px-4 py-4 font-mono text-[11.5px] leading-relaxed text-lime sm:px-5 sm:text-[12px]">
                <p className="break-words">
                  estimasi_i = R_instansi × (m_i ÷ q_i) ÷ (Σm ÷ Σq)
                </p>
                <p className="mt-2 break-words text-[10.5px] text-cream/65 sm:text-[11px]">
                  R_instansi = submit ÷ kebutuhan = {formatNumber(ma.submit)} ÷{" "}
                  {formatNumber(ma.kebutuhan)} = {formatDesimal(estimasi.rasioInstansi, 2)}
                </p>
                <p className="break-words text-[10.5px] text-cream/65 sm:text-[11px]">
                  m_i ÷ q_i = {formasi.jumlah_jurusan} ÷ {formatNumber(formasi.jumlah)} ={" "}
                  {formatDesimal(mjqFormasi, 5)}
                </p>
                <p className="break-words text-[10.5px] text-cream/65 sm:text-[11px]">
                  Σm ÷ Σq = {estimasi.totalJurusanInstansi} ÷{" "}
                  {formatNumber(estimasi.totalKuotaInstansi)} ={" "}
                  {formatDesimal(estimasi.rataRataMJQ, 5)}
                </p>
              </div>

              <ol className="mt-5 space-y-3">
                {[
                  {
                    no: "1",
                    title: "Rasio submit resmi MA RI",
                    body: `${formatNumber(ma.submit)} submit ÷ ${formatNumber(ma.kebutuhan)} kursi = ${formatDesimal(estimasi.rasioInstansi, 2)} submit per kursi (resmi BKN ÷ kebutuhan SSCASN).`,
                  },
                  {
                    no: "2",
                    title: "Kepadatan jurusan formasi ini",
                    body: `${formasi.jumlah_jurusan} pilihan jurusan ÷ ${formatNumber(formasi.jumlah)} kursi = ${formatDesimal(mjqFormasi, 5)} jurusan per kursi.`,
                  },
                  {
                    no: "3",
                    title: "Rata-rata S-1 Informatika MA RI",
                    body: `Dua formasi S-1 Informatika MA RI (632 kursi UMUM + 84 kursi Penyandang Disabilitas) total ${estimasi.totalJurusanInstansi} jurusan dan ${formatNumber(estimasi.totalKuotaInstansi)} kursi → ${formatDesimal(estimasi.rataRataMJQ, 5)} jurusan per kursi.`,
                  },
                  {
                    no: "4",
                    title: "Faktor relatif & estimasi",
                    body: `${formatDesimal(mjqFormasi, 5)} ÷ ${formatDesimal(estimasi.rataRataMJQ, 5)} = ${formatDesimal(faktor, 3)}×. Lalu ${formatDesimal(estimasi.rasioInstansi, 2)} × ${formatDesimal(faktor, 3)} = ${formatDesimal(estimasi.estRasio ?? 0, 2)} → dibulatkan ${formatRasio(estimasi.estRasioBulat ?? 0)}.`,
                  },
                ].map((step) => (
                  <li key={step.no} className="flex gap-3.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink font-mono text-[10px] font-bold text-lime">
                      {step.no}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-extrabold leading-snug text-ink">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-relaxed text-ink-soft">
                        {step.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              {saudara && estimasiSaudara ? (
                <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-paper/60 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                      Formasi saudara · estimasi
                    </p>
                    <p className="mt-1 text-[13px] font-extrabold leading-snug text-ink">
                      {saudara.jenis_formasi_label} · {saudara.jumlah_jurusan} jurusan ·{" "}
                      {formatNumber(saudara.jumlah)} kursi
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-ink-soft">
                      Estimasi {formatRasio(estimasiSaudara.estRasioBulat ?? 0)} submit/kursi
                      (kategori {estimasiSaudara.estKategoriLabel?.toLowerCase()}). Jauh
                      lebih padat karena kursinya hanya {formatNumber(saudara.jumlah)} untuk{" "}
                      {saudara.jumlah_jurusan} jurusan yang sama.
                    </p>
                  </div>
                  <Link
                    href={`/formasi/${saudara.id}/`}
                    className="underline-sweep inline-flex shrink-0 items-center gap-1.5 text-xs font-bold text-ink"
                  >
                    Detail
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              ) : null}

              <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#e7a33e]/40 bg-amber-soft/70 px-4 py-3.5 text-[12px] leading-relaxed text-ink-soft">
                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#9a5f14]" aria-hidden="true" />
                <p>
                  <strong className="font-bold text-ink">Asumsi model:</strong>{" "}
                  minat pelamar dianggap sebanding dengan kepadatan jurusan per
                  kursi. Faktor lain (lokasi, reputasi instansi, syarat khusus,
                  strategi pelamar) tidak diukur. Gunakan hanya sebagai gambaran
                  relatif.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Riwayat MA RI                                                     */}
      {/* ---------------------------------------------------------------- */}
      <section id="riwayat" className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                Riwayat rilis BKN · Mahkamah Agung RI
              </p>
              <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
                Pelamar MA RI{" "}
                <span className="font-display font-normal italic text-ink-soft">
                  naik tiap rilis.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
              {riwayat.length} rilis resmi BKN, dari {pertama ? labelRilis(pertama.tanggal) : "-"}{" "}
              sampai {terakhir ? labelRilis(terakhir.tanggal) : "-"}. Angka resmi
              untuk seluruh formasi MA RI.
            </p>
          </div>

          <div className="mt-9 rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                  <TrendingUp size={17} className="text-moss" aria-hidden="true" />
                  Pertumbuhan pelamar &amp; submit MA RI
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Batang gelap = pelamar (memilih formasi), batang lime = submit
                  (tuntas). Angka di atas batang = total pelamar.
                </p>
              </div>
              {terakhir ? (
                <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                  {formatNumber(terakhir.pelamar)} pelamar · {formatNumber(terakhir.submit)} submit
                </span>
              ) : null}
            </div>

            {sebelumnya && terakhir ? (
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink-soft">
                  Rilis terakhir ({labelRilis(terakhir.tanggal)}):{" "}
                  <strong className="font-bold text-ink">
                    +{formatNumber(terakhir.pelamar - sebelumnya.pelamar)} pelamar
                  </strong>{" "}
                  ·{" "}
                  <strong className="font-bold text-ink">
                    +{formatNumber(terakhir.submit - sebelumnya.submit)} submit
                  </strong>
                </span>
                {pertama ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-3 py-1.5 text-[11px] font-semibold text-ink-soft">
                    Sejak rilis pertama: pelamar{" "}
                    <strong className="font-bold text-ink">
                      +{formatNumber(terakhir.pelamar - pertama.pelamar)}
                    </strong>{" "}
                    (+{formatDesimal(hitungPersen(terakhir.pelamar - pertama.pelamar, pertama.pelamar))}%)
                  </span>
                ) : null}
              </div>
            ) : null}

            <div className="mt-6 overflow-x-auto">
              <div className="min-w-[820px]">
                <div
                  className="relative grid h-64 grid-cols-11 items-end gap-3"
                  role="img"
                  aria-label={`Pertumbuhan pelamar Mahkamah Agung RI: ${riwayat
                    .map(
                      (row) =>
                        `${labelRilis(row.tanggal)}: ${row.pelamar} pelamar, ${row.submit} submit`,
                    )
                    .join("; ")}`}
                >
                  {[25, 50, 75, 100].map((tick) => (
                    <span
                      key={tick}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 border-t border-dashed border-ink/10"
                      style={{ bottom: `${tick}%` }}
                    />
                  ))}

                  {riwayat.map((row) => {
                    const totalHeight = Math.max(
                      4,
                      Math.round((row.pelamar / maxPelamar) * 86),
                    );
                    const submitHeight =
                      row.pelamar > 0
                        ? Math.round((row.submit / row.pelamar) * totalHeight)
                        : 0;
                    const sisaHeight = Math.max(0, totalHeight - submitHeight);
                    return (
                      <div
                        key={row.tanggal}
                        className="group relative flex h-full flex-col items-center justify-end"
                        title={`${labelRilis(row.tanggal)}: ${formatNumber(row.pelamar)} pelamar, ${formatNumber(row.submit)} submit (${formatPersen(hitungPersen(row.submit, row.pelamar))})`}
                      >
                        <span className="mb-2 font-mono text-[9px] font-bold text-ink">
                          {formatNumber(row.pelamar)}
                        </span>
                        <div
                          className="flex w-full max-w-[52px] flex-col justify-end overflow-hidden rounded-t-[7px]"
                          style={{ height: `${totalHeight}%` }}
                        >
                          {sisaHeight > 0 ? (
                            <span
                              className="block w-full bg-ink transition-colors duration-300 group-hover:bg-forest-light"
                              style={{
                                height: `${(sisaHeight / totalHeight) * 100}%`,
                              }}
                            />
                          ) : null}
                          {submitHeight > 0 ? (
                            <span
                              className="block w-full bg-lime-deep transition-colors duration-300 group-hover:bg-lime"
                              style={{
                                height: `${(submitHeight / totalHeight) * 100}%`,
                              }}
                            />
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-2.5 grid grid-cols-11 gap-3 border-t border-ink/10 pt-2.5">
                  {riwayat.map((row) => (
                    <div key={row.tanggal} className="text-center">
                      <span className="block font-mono text-[10px] font-bold text-ink">
                        {tanggalPendek(row.tanggal)}
                      </span>
                      <span className="mt-0.5 block font-mono text-[9px] font-semibold text-moss">
                        {formatPersen(hitungPersen(row.submit, row.pelamar), 0)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-center font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-moss">
                  Tanggal rilis BKN · skala pelamar MA RI
                </p>
              </div>
            </div>

            <div className="mt-7 overflow-x-auto">
              <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
                <caption className="sr-only">
                  Riwayat rilis jumlah pelamar dan submit Mahkamah Agung RI
                </caption>
                <thead>
                  <tr className="border-b border-ink/10 font-mono text-[9px] uppercase tracking-[0.12em] text-moss">
                    <th scope="col" className="py-3 pr-4 font-bold">
                      Rilis
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Pelamar
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Submit
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      % Submit
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      Rasio submit
                    </th>
                    <th scope="col" className="py-3 pr-4 text-right font-bold">
                      +Pelamar
                    </th>
                    <th scope="col" className="py-3 text-right font-bold">
                      +Submit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {riwayat.map((row, index) => {
                    const prev = index > 0 ? riwayat[index - 1] : null;
                    const naikPelamar = prev ? row.pelamar - prev.pelamar : 0;
                    const naikSubmit = prev ? row.submit - prev.submit : 0;
                    const terbaru = index === riwayat.length - 1;
                    return (
                      <tr
                        key={row.tanggal}
                        className={[
                          "border-b border-ink/5 last:border-0",
                          terbaru ? "bg-lime-soft/50" : "",
                        ].join(" ")}
                      >
                        <th scope="row" className="py-3 pr-4 font-semibold text-ink">
                          {labelRilis(row.tanggal)}
                          {terbaru ? (
                            <span className="ml-2 rounded-full bg-ink px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-[0.08em] text-lime">
                              Terbaru
                            </span>
                          ) : null}
                        </th>
                        <td className="py-3 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                          {formatNumber(row.pelamar)}
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                          {formatNumber(row.submit)}
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-[12px] text-ink-soft">
                          {formatPersen(hitungPersen(row.submit, row.pelamar))}
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-[12px] font-bold text-ink">
                          {formatRasio(bulat1(row.submit / ma.kebutuhan))}
                        </td>
                        <td className="py-3 pr-4 text-right font-mono text-[12px] text-ink-soft">
                          {prev ? `+${formatNumber(naikPelamar)}` : "-"}
                        </td>
                        <td className="py-3 text-right font-mono text-[12px] text-ink-soft">
                          {prev ? `+${formatNumber(naikSubmit)}` : "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-ink-soft">
              Kolom rasio submit memakai kebutuhan tetap {formatNumber(ma.kebutuhan)}{" "}
              kursi MA RI agar semua tanggal bisa dibandingkan. Angka pelamar dan
              submit di sini adalah angka resmi BKN untuk instansi Mahkamah Agung
              RI secara keseluruhan - bukan khusus formasi 632 kursi.
            </p>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Resmi vs estimasi + jadwal                                        */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
            <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bdd8b3] bg-[#e7f2df] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#214c30]">
                <ShieldCheck size={12} aria-hidden="true" />
                Resmi BKN / SSCASN
              </span>
              <h2 className="mt-4 text-[21px] font-extrabold leading-snug tracking-[-0.025em] text-ink">
                Yang benar-benar dirilis resmi
              </h2>
              <ul className="mt-4 space-y-3 text-[13px] leading-[1.7] text-ink-soft">
                {[
                  `Identitas formasi: ${formasi.nama_jabatan}, kode ${formasi.jabatan_kode}, ${formatNumber(formasi.jumlah)} kursi, ${formasi.jumlah_jurusan} pilihan jurusan, usia ${formatUsia(formasi.usia_min, formasi.usia_max)}, penghasilan ${formatRupiahRange(formasi.penghasilan_min, formasi.penghasilan_max)} - dari API resmi SSCASN.`,
                  `Pelamar & submit Mahkamah Agung RI per ${stat.snapshot.label}: ${formatNumber(ma.pelamar)} pelamar, ${formatNumber(ma.submit)} submit - dari infografis resmi BKN @bkngoidofficial.`,
                  `Kebutuhan MA RI ${formatNumber(ma.kebutuhan)} kursi - dijumlahkan dari data formasi resmi SSCASN untuk event Seleksi CASN Nasional 2026.`,
                  `Jadwal: pendaftaran ditutup ${jadwal.label} (diperpanjang dari 21 Desember 2026); pengumuman hasil seleksi administrasi ${jadwal.hasil_seleksi_administrasi}.`,
                ].map((text) => (
                  <li key={text} className="flex gap-2.5">
                    <Check size={15} className="mt-1 shrink-0 text-[#3f7a4d]" aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#e7a33e]/50 bg-amber-soft px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#8a5a14]">
                <Calculator size={12} aria-hidden="true" />
                Estimasi model situs · bukan resmi BKN
              </span>
              <h2 className="mt-4 text-[21px] font-extrabold leading-snug tracking-[-0.025em] text-ink">
                Yang dihitung situs ini
              </h2>
              <ul className="mt-4 space-y-3 text-[13px] leading-[1.7] text-ink-soft">
                {[
                  `Estimasi rasio submit formasi 632 kursi: ≈ ${formatRasio(estimasi.estRasioBulat ?? 0)} submit/kursi (kategori ${estimasi.estKategoriLabel?.toLowerCase()}).`,
                  `Estimasi rasio pelamar formasi 632 kursi: ≈ ${formatRasio(estPelamarRasio)} pelamar/kursi.`,
                  `Estimasi formasi saudara (Penyandang Disabilitas, ${formatNumber(saudara?.jumlah ?? 0)} kursi): ≈ ${formatRasio(estimasiSaudara?.estRasioBulat ?? 0)} submit/kursi.`,
                  `Kategori keketatan (Longgar/Moderat/Ketat/Sangat ketat) adalah ambang situs ini, bukan klasifikasi resmi BKN.`,
                  `BKN belum merilis jumlah pelamar per formasi atau jabatan; angka per formasi tidak boleh diklaim sebagai data resmi.`,
                ].map((text) => (
                  <li key={text} className="flex gap-2.5">
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9761c]"
                      aria-hidden="true"
                    />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative mt-6 overflow-hidden rounded-[28px] bg-ink p-5 text-cream shadow-[0_36px_70px_-42px_rgba(16,42,34,0.85)] sm:p-7">
            <div
              aria-hidden="true"
              className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-56 w-56 rounded-full bg-lime/15 blur-3xl"
            />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-[40rem]">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                  Catatan jadwal
                </p>
                <h2 className="mt-2.5 font-display text-[2rem] leading-[1.05] text-cream sm:text-[2.3rem]">
                  Masih ada waktu sampai{" "}
                  <span className="italic text-lime">27 Desember 2026.</span>
                </h2>
                <p className="mt-3 text-[13px] leading-[1.75] text-cream/65">
                  {jadwal.catatan} {jadwal.catatan_hasil} Angka di halaman ini
                  adalah salinan statis rilis {stat.snapshot.label}, bukan data
                  live.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
                <Link
                  href={`/formasi/${formasi.id}/`}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-lime px-5 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
                >
                  Detail formasi {formasi.jabatan_kode}
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <a
                  href={stat.sumber.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-xs font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10"
                >
                  Buka portal SSCASN
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-cream/10 pt-4 text-[11px] font-semibold text-cream/55">
              <a
                href={jadwal.sumber_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-lime underline decoration-lime/30 underline-offset-2 hover:decoration-lime"
              >
                Surat perpanjangan BKN (Instagram resmi)
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              {sumberBkn ? (
                <a
                  href={sumberBkn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 underline decoration-cream/25 underline-offset-2 hover:text-cream"
                >
                  {sumberBkn.nama}
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ) : null}
              <Link
                href="/rasio-pelamar/"
                className="inline-flex items-center gap-1.5 underline decoration-cream/25 underline-offset-2 hover:text-cream"
              >
                Rasio pelamar 23 instansi
              </Link>
              <Link
                href="/rekomendasi/"
                className="inline-flex items-center gap-1.5 underline decoration-cream/25 underline-offset-2 hover:text-cream"
              >
                {rekomendasiCount} formasi rekomendasi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
