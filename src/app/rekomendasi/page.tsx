import type { Metadata } from "next";
import Link from "next/link";
import { RekomendasiDaftar } from "@/components/rekomendasi-daftar";
import { RekomendasiHero } from "@/components/rekomendasi-hero";
import { RekomendasiKriteria } from "@/components/rekomendasi-kriteria";
import { RekomendasiMetodologi } from "@/components/rekomendasi-metodologi";
import {
  getDataset,
  getRekomendasiFormasi,
  getStatistikPelamar,
} from "@/lib/data";
import { formatNumber, formatTanggalWaktu } from "@/lib/format";

export function generateMetadata(): Metadata {
  const { ringkasan } = getRekomendasiFormasi();
  return {
    title: `${ringkasan.total} Formasi Rekomendasi S-1 Informatika - Kuota Besar, Jurusan Sedikit`,
    description: `${ringkasan.total} formasi CPNS 2026 pilihan untuk S-1 Informatika: formasi Umum, kuota minimal 2 kursi, estimasi rasio di bawah 15 : 1, skor 40% kuota + 30% jurusan + 30% estimasi rasio. Total ${formatNumber(ringkasan.kursi)} kursi di ${ringkasan.instansi} instansi. Skor dan estimasi adalah model situs ini, bukan data resmi BKN.`,
    alternates: { canonical: "/rekomendasi/" },
    openGraph: {
      title: `${ringkasan.total} Formasi Rekomendasi CPNS 2026 untuk S-1 Informatika`,
      description: `Kuota besar, pilihan jurusan sedikit, estimasi rasio di bawah 15 : 1. ${ringkasan.total} formasi pilihan dari 526 formasi S-1 Informatika dengan skor dan metodologi terbuka.`,
      type: "article",
    },
  };
}

export default function RekomendasiPage() {
  const { meta } = getDataset();
  const { items, ringkasan } = getRekomendasiFormasi();
  const statistik = getStatistikPelamar();

  return (
    <>
      <RekomendasiHero
        ringkasan={ringkasan}
        snapshotLabel={statistik.snapshot.label}
        totalFormasi={meta.ringkasan.total_formasi_s1_informatika}
      />
      <RekomendasiKriteria
        ringkasan={ringkasan}
        totalFormasi={meta.ringkasan.total_formasi_s1_informatika}
      />
      <RekomendasiDaftar items={items} ringkasan={ringkasan} />
      <RekomendasiMetodologi
        ringkasan={ringkasan}
        snapshotLabel={statistik.snapshot.label}
        diambilPada={formatTanggalWaktu(meta.diambil_pada)}
      />
      <section className="bg-paper-deep/55 py-12 md:py-16">
        <div className="mx-auto max-w-[1240px] px-5 md:px-8">
          <div className="flex flex-col gap-4 rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-6">
            <div>
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                Langkah berikutnya
              </p>
              <h2 className="mt-1.5 text-balance text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                Sudah ketemu formasi incaran? Cek persyaratan lengkapnya di
                halaman detail.
              </h2>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-soft">
                {formatNumber(meta.ringkasan.total_formasi_s1_informatika)}{" "}
                formasi S-1 Informatika bisa dijelajahi lewat tier jurusan atau
                seluruhnya lewat beranda.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <a
                href="#daftar-rekomendasi"
                className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-5 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
              >
                Kembali ke daftar
              </a>
              <Link
                href="/s1-informatika/"
                className="inline-flex h-11 items-center justify-center rounded-full border border-ink/15 bg-paper/70 px-5 text-xs font-bold text-ink transition-colors hover:border-ink/35"
              >
                Halaman fokus jurusan
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
