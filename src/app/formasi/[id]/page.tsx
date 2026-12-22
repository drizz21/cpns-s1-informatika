import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  Check,
  ChevronRight,
  CircleAlert,
  ExternalLink,
  FileText,
  GraduationCap,
  Landmark,
  ListChecks,
  MapPin,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import {
  ExclusiveBadge,
  FokusBadge,
  JenisFormasiBadge,
} from "@/components/badges";
import { PersyaratanList } from "@/components/persyaratan-list";
import {
  getDataset,
  getFormasiById,
  getFormasiTerkait,
  getStatistikInstansiByNama,
  getStatistikPelamar,
} from "@/lib/data";
import {
  formatNumber,
  formatPersen,
  formatRasio,
  formatRupiahRange,
  formatUsia,
  kategoriBadgeClass,
  kategoriDotClass,
} from "@/lib/format";

const PSTI_MA_RI_ID = "71048d33-626f-4f08-a5a0-8adad177fdb1";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDataset().formasi.map((item) => ({ id: item.id }));
}

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const formasi = getFormasiById(id);
  if (!formasi) {
    return { title: "Formasi tidak ditemukan" };
  }

  const title = `${formasi.nama_jabatan} — ${formasi.instansi_singkat}`;
  const description = `${formasi.nama_jabatan} di ${formasi.instansi}: ${formatNumber(formasi.jumlah)} kebutuhan, ${formasi.jumlah_jurusan} pilihan jurusan (termasuk S-1 INFORMATIKA), lokasi ${formasi.lokasi_ringkas}. Lihat persyaratan lengkap formasi CPNS 2026 ini.`;

  return {
    title,
    description,
    alternates: { canonical: `/formasi/${formasi.id}/` },
    openGraph: {
      title: `${title} · Formasi S-1 Informatika CPNS 2026`,
      description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${title} · CPNS 2026`,
      description,
    },
  };
}

function StatTile({
  icon,
  label,
  children,
  accent = false,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className={[
        "relative flex min-h-[124px] flex-col overflow-hidden rounded-[22px] border p-4 sm:min-h-[136px] sm:p-5",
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
        <span className={accent ? "text-lime/80" : "text-moss"} aria-hidden="true">
          {icon}
        </span>
      </div>
      <div className="mt-auto pt-4">{children}</div>
    </div>
  );
}

function DetailCard({
  icon,
  title,
  subtitle,
  badge,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle?: string;
  badge?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3.5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-ink text-lime">
            {icon}
          </span>
          <div className="min-w-0">
            <h2 className="text-[19px] font-extrabold leading-tight tracking-[-0.025em] text-ink sm:text-[21px]">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                {subtitle}
              </p>
            ) : null}
          </div>
        </div>
        {badge ? (
          <span className="inline-flex items-center rounded-full border border-ink/10 bg-paper px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function FormasiDetailPage({ params }: PageProps) {
  const { id } = await params;
  const formasi = getFormasiById(id);
  if (!formasi) notFound();

  const { meta } = getDataset();
  const terkait = getFormasiTerkait(formasi, 3);
  const lainnya = formasi.pendidikan.filter(
    (token) => token !== "S-1 INFORMATIKA",
  );
  const rasioInstansi = getStatistikInstansiByNama(formasi.instansi);
  const rasioData = getStatistikPelamar();
  const rasioSubmitBulat = rasioInstansi
    ? Math.round(rasioInstansi.rasioSubmit * 10) / 10
    : 0;
  const rasioPelamarBulat = rasioInstansi
    ? Math.round(rasioInstansi.rasioPelamar * 10) / 10
    : 0;

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10 bg-paper">
        <div
          aria-hidden="true"
          className="bg-dotgrid pointer-events-none absolute inset-0 opacity-45"
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent 85%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-40 h-[440px] w-[440px] rounded-full bg-lime/30 blur-[100px]"
        />

        <div className="relative mx-auto max-w-[1240px] px-5 pb-8 pt-6 md:px-8 md:pb-12 md:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft"
          >
            <Link href="/" className="transition-colors hover:text-ink">
              Beranda
            </Link>
            <ChevronRight size={12} className="text-moss" aria-hidden="true" />
            <Link
              href="/#jelajah"
              className="transition-colors hover:text-ink"
            >
              Semua formasi
            </Link>
            <ChevronRight size={12} className="text-moss" aria-hidden="true" />
            <span className="text-ink">{formasi.instansi_singkat}</span>
          </nav>

          <div className="mt-7 grid items-end gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-12">
            <div className="animate-rise">
              <div className="flex flex-wrap items-center gap-2">
                <JenisFormasiBadge
                  slug={formasi.jenis_formasi_slug}
                  label={formasi.jenis_formasi_label}
                />
                {formasi.fokus_kurang_dari_10 ? <FokusBadge /> : null}
                {formasi.hanya_s1_informatika ? <ExclusiveBadge /> : null}
              </div>

              <h1 className="mt-5 text-balance text-[2.15rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-ink sm:text-[2.9rem] lg:text-[3.3rem]">
                {formasi.nama_jabatan}
              </h1>

              <div className="mt-5 space-y-2.5">
                <p className="flex items-start gap-2.5 text-sm font-bold leading-snug text-ink">
                  <Building2
                    size={17}
                    className="mt-0.5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  <span>
                    {formasi.instansi}
                    <span className="ml-2 rounded-md bg-paper-deep/80 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-ink-soft">
                      {formasi.instansi_singkat}
                    </span>
                  </span>
                </p>
                <p className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-soft">
                  <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  <span>{formasi.lokasi_ringkas}</span>
                </p>
              </div>
            </div>

            <div className="relative animate-rise [animation-delay:120ms] lg:justify-self-end lg:self-end">
              <div className="relative w-full max-w-[360px] overflow-hidden rounded-[26px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-6 lg:max-w-[380px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-lime/40 blur-2xl"
                />
                <div className="relative flex items-center justify-between gap-3">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-moss">
                    Tiket formasi · CPNS 2026
                  </span>
                  <Landmark size={15} className="text-moss" aria-hidden="true" />
                </div>
                <p className="relative mt-4 font-mono text-[2rem] font-bold leading-none tracking-[-0.02em] text-ink sm:text-[2.35rem]">
                  {formasi.jabatan_kode}
                </p>
                <p className="relative mt-2 text-xs text-ink-soft">
                  Kode jabatan — gunakan untuk mencocokkan di portal SSCASN.
                </p>
                <div
                  className="relative my-4 border-t border-dashed border-ink/20"
                  aria-hidden="true"
                />
                <dl className="relative grid grid-cols-2 gap-4">
                  <div>
                    <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                      Kelompok pendidikan
                    </dt>
                    <dd className="mt-1 text-[13px] font-extrabold text-ink">
                      {formasi.group_pendidikan}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                      Periode
                    </dt>
                    <dd className="mt-1 text-[13px] font-extrabold text-ink">
                      Periode {formasi.periode} · {formasi.jenis_pengadaan}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <div className="relative mt-9 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            <StatTile
              accent
              icon={<Users size={16} strokeWidth={2.2} />}
              label="Kebutuhan"
            >
              <p className="flex items-baseline gap-2">
                <span className="font-display text-[3.3rem] leading-[0.78] tracking-[-0.02em] text-lime">
                  {formatNumber(formasi.jumlah)}
                </span>
                <span className="text-xs font-bold text-cream/70">orang</span>
              </p>
            </StatTile>

            <StatTile
              icon={<GraduationCap size={16} strokeWidth={2.2} />}
              label="Pilihan jurusan"
            >
              <p className="flex items-baseline gap-2">
                <span className="font-display text-[3.3rem] leading-[0.78] tracking-[-0.02em] text-ink">
                  {formasi.jumlah_jurusan}
                </span>
                <span className="text-xs font-bold text-ink-soft">jurusan</span>
              </p>
              <p className="mt-1.5 text-[11px] font-semibold leading-snug text-ink-soft">
                {formasi.hanya_s1_informatika
                  ? "Hanya S-1 INFORMATIKA"
                  : formasi.fokus_kurang_dari_10
                    ? "Termasuk fokus < 10 jurusan"
                    : "Bukan kategori fokus < 10"}
              </p>
            </StatTile>

            <StatTile
              icon={<CalendarClock size={16} strokeWidth={2.2} />}
              label="Batas usia"
            >
              <p className="text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[22px]">
                {formatUsia(formasi.usia_min, formasi.usia_max)}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold leading-snug text-ink-soft">
                Diukur saat mendaftar
              </p>
            </StatTile>

            <StatTile
              icon={<Wallet size={16} strokeWidth={2.2} />}
              label="Perkiraan penghasilan"
            >
              <p className="text-balance text-[16px] font-extrabold leading-snug tracking-[-0.02em] text-ink tabular-nums sm:text-[18px]">
                {formatRupiahRange(
                  formasi.penghasilan_min,
                  formasi.penghasilan_max,
                )}
              </p>
              <p className="mt-1.5 text-[11px] font-semibold leading-snug text-ink-soft">
                Sesuai data resmi formasi
              </p>
            </StatTile>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-5 py-10 md:px-8 md:py-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start xl:gap-8">
          <div className="min-w-0 space-y-5">
            {formasi.hanya_s1_informatika ? (
              <div className="flex items-start gap-3.5 rounded-[22px] bg-lime p-4 text-ink shadow-card sm:p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-lime">
                  <Star
                    size={15}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <p className="text-sm font-extrabold leading-snug">
                    Formasi eksklusif — hanya menerima S-1 INFORMATIKA.
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink/70">
                    Daftar kualifikasi pendidikannya tidak memuat jurusan lain,
                    sehingga peluangnya paling terarah untuk lulusan S-1
                    Informatika.
                  </p>
                </div>
              </div>
            ) : null}

            <DetailCard
              icon={<GraduationCap size={18} aria-hidden="true" />}
              title="Kualifikasi pendidikan"
              subtitle="S-1 INFORMATIKA ditampilkan di awal dan ditandai; urutan jurusan lain mengikuti data resmi SSCASN."
              badge={`${formasi.jumlah_jurusan} jurusan`}
            >
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-ink bg-ink px-3 py-2 text-[12px] font-bold leading-none tracking-[0.01em] text-lime shadow-[0_10px_20px_-14px_rgba(16,42,34,0.9)]">
                  <Check size={13} strokeWidth={3} aria-hidden="true" />
                  S-1 INFORMATIKA
                </span>
                {lainnya.map((token) => (
                  <span
                    key={token}
                    className="inline-flex items-center rounded-xl border border-ink/10 bg-paper/60 px-3 py-2 text-[12px] font-semibold leading-none tracking-[0.01em] text-ink-soft"
                  >
                    {token}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-paper/55 px-4 py-3.5 text-xs leading-relaxed text-ink-soft">
                <CircleAlert
                  size={14}
                  className="mt-0.5 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <p>
                  {formasi.hanya_s1_informatika ? (
                    <>
                      Daftar pendidikan pada formasi ini{" "}
                      <strong className="font-bold text-ink">
                        hanya berisi S-1 INFORMATIKA
                      </strong>
                      , tanpa jurusan lain. Jumlah jurusan: 1.
                    </>
                  ) : formasi.fokus_kurang_dari_10 ? (
                    <>
                      Formasi ini membuka{" "}
                      <strong className="font-bold text-ink">
                        {formasi.jumlah_jurusan} pilihan jurusan
                      </strong>{" "}
                      (kurang dari 10), sehingga termasuk kategori fokus. Daftar
                      di atas adalah seluruh jurusan yang diterima.
                    </>
                  ) : (
                    <>
                      Formasi ini membuka{" "}
                      <strong className="font-bold text-ink">
                        {formasi.jumlah_jurusan} pilihan jurusan
                      </strong>{" "}
                      (10 atau lebih), sehingga tidak termasuk kategori fokus
                      &lt; 10 jurusan. S-1 INFORMATIKA tetap salah satu jurusan
                      yang diterima.
                    </>
                  )}
                </p>
              </div>
            </DetailCard>

            <DetailCard
              icon={<FileText size={18} aria-hidden="true" />}
              title="Uraian tugas"
              subtitle="Teks asli dari data formasi SSCASN."
            >
              {formasi.jobdesc ? (
                <p className="text-pretty text-[14px] leading-[1.85] text-ink">
                  {formasi.jobdesc}
                </p>
              ) : (
                <div className="flex items-start gap-3 rounded-2xl border border-dashed border-ink/20 bg-paper/50 px-4 py-4 text-[13px] leading-relaxed text-ink-soft">
                  <CircleAlert
                    size={16}
                    className="mt-0.5 shrink-0 text-amber"
                    aria-hidden="true"
                  />
                  <p>
                    Uraian tugas tidak dicantumkan pada data resmi formasi ini.
                    Cek detail tambahan di pengumuman instansi atau portal
                    SSCASN.
                  </p>
                </div>
              )}
            </DetailCard>

            <DetailCard
              icon={<ListChecks size={18} aria-hidden="true" />}
              title="Persyaratan dokumen"
              subtitle="Dikelompokkan per kategori pelamar. Badge menunjukkan kewajiban dan jenis persyaratan."
              badge={`${formasi.persyaratan.length} item`}
            >
              <PersyaratanList persyaratan={formasi.persyaratan} />
            </DetailCard>

            <DetailCard
              icon={<MapPin size={18} aria-hidden="true" />}
              title="Lokasi penempatan"
              subtitle="Path lengkap unit penempatan sesuai data resmi."
            >
              <ol className="space-y-0">
                {formasi.lokasi_path.map((part, index) => {
                  const isLast = index === formasi.lokasi_path.length - 1;
                  return (
                    <li key={`${index}-${part}`} className="flex gap-3.5">
                      <div className="flex flex-col items-center">
                        <span
                          className={[
                            "grid h-7 w-7 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold",
                            isLast
                              ? "bg-lime text-ink"
                              : "bg-paper text-ink-soft",
                          ].join(" ")}
                        >
                          {index + 1}
                        </span>
                        {!isLast ? (
                          <span
                            className="my-1 w-px flex-1 bg-ink/15"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                      <p
                        className={[
                          "min-w-0 pt-1 text-[13px] leading-relaxed",
                          isLast
                            ? "pb-0 font-extrabold text-ink"
                            : "pb-4 font-semibold text-ink-soft",
                        ].join(" ")}
                      >
                        {part}
                      </p>
                    </li>
                  );
                })}
              </ol>
              {formasi.lokasi_path.length > 1 ? (
                <p className="mt-5 flex items-start gap-2 border-t border-ink/10 pt-4 text-xs leading-relaxed text-ink-soft">
                  <Building2
                    size={14}
                    className="mt-0.5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  Penempatan paling spesifik:{" "}
                  <strong className="font-bold text-ink">
                    {formasi.lokasi_ringkas}
                  </strong>
                  .
                </p>
              ) : null}
            </DetailCard>
          </div>

          <aside className="min-w-0 space-y-5">
            {rasioInstansi ? (
              <section className="rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                    Rasio instansi
                  </h2>
                  <span
                    className={[
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
                      kategoriBadgeClass(rasioInstansi.kategori),
                    ].join(" ")}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(rasioInstansi.kategori)}`}
                      aria-hidden="true"
                    />
                    {rasioInstansi.kategoriLabel}
                  </span>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-ink-soft">
                  Data resmi BKN {rasioData.snapshot.label} untuk{" "}
                  {rasioInstansi.nama} secara keseluruhan — bukan khusus formasi
                  ini.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-paper/70 p-3">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Rasio submit
                    </p>
                    <p className="mt-1 font-mono text-[15px] font-bold leading-none text-ink">
                      {formatRasio(rasioSubmitBulat)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-paper/70 p-3">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Rasio pelamar
                    </p>
                    <p className="mt-1 font-mono text-[15px] font-bold leading-none text-ink">
                      {formatRasio(rasioPelamarBulat)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-paper/70 p-3">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Pelamar
                    </p>
                    <p className="mt-1 font-mono text-[13px] font-bold leading-none text-ink">
                      {formatNumber(rasioInstansi.pelamar)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-paper/70 p-3">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Submit
                    </p>
                    <p className="mt-1 font-mono text-[13px] font-bold leading-none text-ink">
                      {formatNumber(rasioInstansi.submit)}
                    </p>
                    <p className="mt-1 text-[10px] text-ink-soft">
                      {formatPersen(rasioInstansi.persenSubmit)} dari pelamar
                    </p>
                  </div>
                </div>
                <div className="mt-4 rounded-xl border border-ink/10 bg-paper/55 px-3.5 py-3 text-[11px] leading-relaxed text-ink-soft">
                  Kebutuhan {rasioInstansi.nama} {formatNumber(rasioInstansi.kebutuhan)}{" "}
                  kursi. Formasi ini butuh {formatNumber(formasi.jumlah)} orang.
                  Rasio bukan peluang lulus dan bukan persaingan per formasi.
                </div>
                <Link
                  href="/rasio-pelamar/#kalkulator"
                  className="underline-sweep mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-ink"
                >
                  Hitung rasio formasi ini
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
                {formasi.id === PSTI_MA_RI_ID ? (
                  <Link
                    href="/pantau/psti-ma-ri/"
                    className="group mt-4 flex items-center justify-between gap-3 rounded-2xl bg-lime p-3.5 text-ink transition-colors hover:bg-lime-soft"
                  >
                    <span>
                      <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-ink/60">
                        Segmen khusus
                      </span>
                      <span className="mt-1 block text-[13px] font-extrabold leading-snug">
                        Pantau pelamar &amp; submit formasi ini
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null}
              </section>
            ) : null}

            <section className="rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
              <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                Data administrasi
              </h2>
              <dl className="mt-4 divide-y divide-ink/10">
                {[
                  { label: "Instansi", value: formasi.instansi },
                  {
                    label: "Jenis formasi",
                    value: formasi.jenis_formasi_label,
                  },
                  {
                    label: "Kode jabatan",
                    value: formasi.jabatan_kode,
                    mono: true,
                  },
                  {
                    label: "Kelompok pendidikan",
                    value: formasi.group_pendidikan,
                  },
                  {
                    label: "Jenis pengadaan",
                    value: `${formasi.jenis_pengadaan} · Periode ${formasi.periode}`,
                  },
                  {
                    label: "Lokasi ringkas",
                    value: formasi.lokasi_ringkas,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-start justify-between gap-4 py-3 first:pt-0 last:pb-0"
                  >
                    <dt className="shrink-0 text-xs text-ink-soft">
                      {row.label}
                    </dt>
                    <dd
                      className={[
                        "text-right text-[13px] font-bold leading-snug text-ink",
                        row.mono ? "font-mono text-[12px]" : "",
                      ].join(" ")}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="relative overflow-hidden rounded-[26px] bg-ink p-5 text-cream shadow-[0_30px_60px_-38px_rgba(16,42,34,0.8)] sm:p-6">
              <div
                aria-hidden="true"
                className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-full bg-lime/15 blur-3xl"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-lime/30 bg-lime/10 px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-lime">
                  <ShieldCheck size={11} aria-hidden="true" />
                  Sumber resmi
                </span>
                <h2 className="mt-4 font-display text-[1.75rem] leading-[1.05] text-cream">
                  Cocokkan dengan pengumuman{" "}
                  <span className="italic text-lime">SSCASN.</span>
                </h2>
                <p className="mt-2.5 text-[13px] leading-[1.7] text-cream/60">
                  Data di halaman ini disalin dari API publik SSCASN BKN pada{" "}
                  {meta.event.nama}. Persyaratan, lokasi, dan jadwal dapat
                  berubah setelah snapshot diambil.
                </p>
                <a
                  href={meta.sumber.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-lime px-4 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
                >
                  Buka portal SSCASN
                  <ExternalLink
                    size={13}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
                <p className="mt-3 text-center text-[10px] leading-relaxed text-cream/40">
                  Situs independen, bukan milik BKN atau instansi.
                </p>
              </div>
            </section>

            {terkait.length > 0 ? (
              <section className="rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                    Formasi lain di {formasi.instansi_singkat}
                  </h2>
                  <span className="font-mono text-[10px] font-bold text-ink-soft">
                    {terkait.length}
                  </span>
                </div>
                <div className="mt-4 space-y-2.5">
                  {terkait.map((item) => (
                    <Link
                      key={item.id}
                      href={`/formasi/${item.id}/`}
                      className="group block rounded-2xl border border-ink/10 bg-paper/50 p-3.5 transition-colors hover:border-ink/30 hover:bg-paper"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-[13px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                          {item.nama_jabatan}
                        </p>
                        <ArrowUpRight
                          size={14}
                          className="mt-0.5 shrink-0 text-moss transition-colors group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-ink-soft">
                        {item.jenis_formasi_label} · {item.lokasi_ringkas}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-cream px-2 py-1 font-mono text-[10px] font-bold leading-none text-ink">
                          {item.jumlah_jurusan} jurusan
                        </span>
                        <span className="rounded-md bg-cream px-2 py-1 font-mono text-[10px] font-bold leading-none text-ink">
                          {formatNumber(item.jumlah)} kebutuhan
                        </span>
                        {item.hanya_s1_informatika ? (
                          <span className="inline-flex items-center gap-1 rounded-md bg-ink px-2 py-1 font-mono text-[9px] font-bold uppercase leading-none tracking-[0.04em] text-lime">
                            <Star
                              size={8}
                              fill="currentColor"
                              aria-hidden="true"
                            />
                            Eksklusif
                          </span>
                        ) : item.fokus_kurang_dari_10 ? (
                          <span className="rounded-md bg-lime px-2 py-1 font-mono text-[9px] font-bold uppercase leading-none tracking-[0.04em] text-ink">
                            Fokus &lt; 10
                          </span>
                        ) : null}
                      </div>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/#jelajah"
                  className="underline-sweep mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-ink"
                >
                  Lihat semua formasi
                  <ArrowUpRight size={13} aria-hidden="true" />
                </Link>
              </section>
            ) : null}
          </aside>
        </div>
      </div>
    </>
  );
}
