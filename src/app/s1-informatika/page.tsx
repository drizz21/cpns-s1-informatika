import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  ExternalLink,
  FileCheck2,
  Gauge,
  ShieldCheck,
  Star,
} from "lucide-react";
import { FokusDistribusi } from "@/components/fokus-distribusi";
import { FokusExplorer } from "@/components/fokus-explorer";
import { FokusHero } from "@/components/fokus-hero";
import { FokusKriteria } from "@/components/fokus-kriteria";
import {
  getDataset,
  getFokusStats,
  getFokusSummaries,
  getRekomendasiFormasi,
  getStatistikNasional,
  getStatistikPelamar,
  getStats,
  getTierStats,
  getTierSummaries,
} from "@/lib/data";
import {
  formatDesimal,
  formatNumber,
  formatPersen,
  formatRasio,
} from "@/lib/format";

export const metadata: Metadata = {
  title: "Formasi Fokus S-1 Informatika — Tier < 10, < 20, < 30 Jurusan",
  description:
    "Formasi CPNS 2026 yang menerima S-1 INFORMATIKA, disaring per tier pilihan jurusan: < 30 jurusan (332 formasi), < 20 jurusan (328), dan fokus < 10 jurusan (54, termasuk 2 yang hanya menerima S-1 Informatika). Urut dari kebutuhan terbanyak, lengkap dengan daftar jurusan.",
  alternates: { canonical: "/s1-informatika/" },
};

export default function FokusPage() {
  const { meta } = getDataset();
  const homeStats = getStats();
  const fokusStats = getFokusStats();
  const fokusSummaries = getFokusSummaries();
  const tierStats = getTierStats();
  const tierSummaries = getTierSummaries("lt30");
  const rekomendasi = getRekomendasiFormasi();
  const rasioData = getStatistikPelamar();
  const rasioNasional = getStatistikNasional();
  const tier30 = tierStats.find((row) => row.kode === "lt30");
  const tier20 = tierStats.find((row) => row.kode === "lt20");

  const contohFokus =
    fokusSummaries.find(
      (item) => item.instansi_singkat === "BGN" && item.jumlah_jurusan === 5,
    ) ?? fokusSummaries[0];
  const contohEksklusif = fokusSummaries.filter(
    (item) => item.hanya_s1_informatika,
  );

  const langkah = [
    {
      no: "01",
      title: "Pilih tier & formasi",
      body: "Mulai dari tier < 10, < 20, atau < 30 jurusan, lalu saring instansi, jenis formasi, atau tombol eksklusif. Daftar otomatis urut dari kebutuhan terbanyak.",
    },
    {
      no: "02",
      title: "Cocokkan di SSCASN",
      body: "Bandingkan kode jabatan, kualifikasi pendidikan, dan persyaratan dengan pengumuman resmi di portal SSCASN sebelum mendaftar.",
    },
    {
      no: "03",
      title: "Siapkan dokumen",
      body: "Perhatikan persyaratan khusus sesuai jenis formasi (disabilitas, putra/putri Papua, lulusan terbaik) dan tenggat unggah dokumen.",
    },
  ];

  return (
    <>
      <FokusHero
        homeStats={homeStats}
        fokusStats={fokusStats}
        tierStats={tierStats}
      />
      <FokusKriteria
        totalFormasi={homeStats.totalFormasi}
        maxJurusan={homeStats.maxJurusan}
        tierStats={tierStats}
        contohFokus={contohFokus}
        contohEksklusif={contohEksklusif}
      />
      <FokusDistribusi stats={fokusStats} tierStats={tierStats} />

      <section className="border-b border-ink/10 bg-paper py-8 md:py-10">
        <div className="mx-auto grid max-w-[1240px] gap-4 px-5 md:grid-cols-2 md:px-8">
          <div className="flex flex-col gap-5 rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink text-lime">
                <Gauge size={19} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  Halaman rasio pelamar
                </p>
                <h2 className="mt-1.5 text-balance text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                  Seberapa ketat instansi pilihanmu?
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                  Data resmi BKN {rasioData.snapshot.label}:{" "}
                  {formatNumber(rasioNasional.pelamar)} pelamar,{" "}
                  {formatNumber(rasioNasional.submit)} submit (
                  {formatPersen(rasioNasional.persenSubmit)}),{" "}
                  {formatNumber(rasioNasional.kebutuhan)} kursi — rasio{" "}
                  {formatRasio(rasioNasional.rasioPelamar)}. Klik baris instansi
                  untuk melihat daftar formasi S-1 Informatika-nya.
                </p>
              </div>
            </div>
            <Link
              href="/rasio-pelamar/"
              className="group mt-auto inline-flex h-11 items-center justify-between gap-2 self-stretch rounded-full bg-ink px-5 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
            >
              Buka rasio pelamar
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <div className="flex flex-col gap-5 rounded-[26px] border border-ink/10 bg-lime-soft/70 p-5 shadow-card sm:p-6">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lime text-ink">
                <Star size={19} strokeWidth={2.2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                  Halaman rekomendasi · berbasis estimasi
                </p>
                <h2 className="mt-1.5 text-balance text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                  {rekomendasi.ringkasan.total} formasi pilihan: kuota besar,
                  jurusan sedikit.
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                  {formatNumber(rekomendasi.ringkasan.kursi)} kursi dari{" "}
                  {rekomendasi.ringkasan.instansi} instansi, semuanya formasi
                  Umum dengan estimasi rasio{" "}
                  {formatDesimal(rekomendasi.ringkasan.estMin)}–
                  {formatDesimal(rekomendasi.ringkasan.estMaks)} : 1.
                  Skor dan estimasi dibuat situs ini — bukan data resmi BKN.
                </p>
              </div>
            </div>
            <Link
              href="/rekomendasi/"
              className="group mt-auto inline-flex h-11 items-center justify-between gap-2 self-stretch rounded-full bg-lime px-5 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
            >
              Lihat {rekomendasi.ringkasan.total} formasi rekomendasi
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="daftar-fokus"
        className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                Daftar formasi terarah · {formatNumber(tier30?.formasi ?? 0)}{" "}
                formasi &lt; 30 jurusan
              </p>
              <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
                Pilih tier yang paling dekat{" "}
                <span className="font-display font-normal italic text-ink-soft">
                  dengan jurusanmu.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
              Tombol tier di bawah berpindah antara{" "}
              <strong className="font-bold text-ink">
                &lt; 30 ({formatNumber(tier30?.formasi ?? 0)})
              </strong>
              ,{" "}
              <strong className="font-bold text-ink">
                &lt; 20 ({formatNumber(tier20?.formasi ?? 0)})
              </strong>
              , dan{" "}
              <strong className="font-bold text-ink">
                fokus &lt; 10 ({formatNumber(fokusStats.totalFormasi)})
              </strong>
              . Urutan default: kebutuhan terbanyak. Token S-1 INFORMATIKA
              selalu ditandai di setiap kartu.
            </p>
          </div>

          <div className="mt-8">
            <FokusExplorer formations={tierSummaries} />
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="relative overflow-hidden rounded-[30px] bg-ink p-6 text-cream shadow-[0_36px_70px_-40px_rgba(16,42,34,0.85)] sm:p-9 md:p-11">
            <div
              aria-hidden="true"
              className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-lime/15 blur-3xl"
            />

            <div className="relative grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-14">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                  <ShieldCheck size={12} strokeWidth={2.6} aria-hidden="true" />
                  Sebelum mendaftar
                </span>
                <h2 className="mt-5 text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-cream sm:text-[2.5rem]">
                  Data ini peta awal,{" "}
                  <span className="font-display font-normal italic text-lime">
                    keputusan akhirnya di SSCASN.
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-[1.75] text-cream/60">
                  Snapshot diambil {formatNumber(homeStats.totalFormasi)} formasi
                  S-1 Informatika dari {meta.event.nama}. Formasi, persyaratan,
                  dan jadwal bisa berubah setelah data diambil.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={meta.sumber.portal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full bg-lime px-5 text-sm font-bold text-ink transition-colors hover:bg-lime-soft"
                  >
                    <ExternalLink size={15} aria-hidden="true" />
                    Buka portal SSCASN
                  </a>
                  <Link
                    href="/#jelajah"
                    className="group inline-flex h-[50px] items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-sm font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10"
                  >
                    Jelajahi semua formasi
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </div>

              <ol className="space-y-3">
                {langkah.map((item) => (
                  <li
                    key={item.no}
                    className="flex items-start gap-4 rounded-2xl border border-cream/10 bg-cream/[0.05] p-4 sm:p-5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-lime font-mono text-[11px] font-bold text-ink">
                      {item.no}
                    </span>
                    <div className="min-w-0">
                      <h3 className="flex items-center gap-2 text-[14px] font-extrabold text-cream">
                        {item.title}
                        {item.no === "03" ? (
                          <FileCheck2
                            size={15}
                            className="text-lime"
                            aria-hidden="true"
                          />
                        ) : null}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.65] text-cream/60">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
