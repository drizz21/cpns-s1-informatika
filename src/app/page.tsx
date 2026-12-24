import type { Metadata } from "next";
import { FormationExplorer } from "@/components/formation-explorer";
import { HomeHero } from "@/components/home-hero";
import { HomeInsights } from "@/components/home-insights";
import { HomeMethodology } from "@/components/home-methodology";
import { HomeRasioTeaser } from "@/components/home-rasio-teaser";
import { HomeRekomendasiTeaser } from "@/components/home-rekomendasi-teaser";
import { InstansiMap } from "@/components/instansi-map";
import {
  getCardSummaries,
  getDataset,
  getRekomendasiFormasi,
  getStatistikNasional,
  getStatistikPelamar,
  getStats,
} from "@/lib/data";
import { formatNumber } from "@/lib/format";

export function generateMetadata(): Metadata {
  const { ringkasan } = getRekomendasiFormasi();
  return {
    title: "526 Formasi CPNS 2026 untuk S-1 Informatika - Data Resmi SSCASN",
    description: `Jelajahi 526 formasi CPNS 2026 yang menerima S-1 INFORMATIKA dari data resmi SSCASN BKN. Filter instansi, jenis formasi, dan tier jurusan (< 10, < 20, < 30); 54 formasi fokus < 10 jurusan, 2 formasi khusus S-1 Informatika, dan ${ringkasan.total} formasi rekomendasi pilihan.`,
    alternates: { canonical: "/" },
  };
}

export default function HomePage() {
  const { meta } = getDataset();
  const stats = getStats();
  const summaries = getCardSummaries();
  const exclusive = summaries.filter((item) => item.hanya_s1_informatika);
  const statistik = getStatistikPelamar();
  const nasional = getStatistikNasional();
  const rekomendasi = getRekomendasiFormasi();

  return (
    <>
      <HomeHero stats={stats} meta={meta} />
      <HomeInsights stats={stats} exclusive={exclusive} />
      <HomeRasioTeaser
        nasional={nasional}
        snapshotLabel={statistik.snapshot.label}
      />
      <HomeRekomendasiTeaser ringkasan={rekomendasi.ringkasan} />

      <section
        id="jelajah"
        className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
      >
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
                Jelajahi data · {formatNumber(stats.totalFormasi)} formasi
              </p>
              <h2 className="mt-3 max-w-[38rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
                Semua formasi yang menerima{" "}
                <span className="font-display font-normal italic text-ink-soft">
                  S-1 Informatika.
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
              {formatNumber(stats.totalKebutuhan)} kebutuhan di{" "}
              {stats.totalInstansi} instansi. Cari berdasarkan jabatan,
              instansi, atau lokasi, lalu saring sesuai kategori yang kamu
              butuhkan.
            </p>
          </div>

          <div className="mt-8">
            <FormationExplorer formations={summaries} />
          </div>
        </div>
      </section>

      <InstansiMap stats={stats} />
      <HomeMethodology meta={meta} stats={stats} />
    </>
  );
}
