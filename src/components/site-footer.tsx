import Link from "next/link";
import { ArrowUpRight, Asterisk } from "lucide-react";
import {
  getDataset,
  getRekomendasiFormasi,
  getStats,
  getTierStats,
} from "@/lib/data";
import { formatNumber, formatTanggalWaktu } from "@/lib/format";

export function SiteFooter() {
  const { meta } = getDataset();
  const stats = getStats();
  const tier30 = getTierStats().find((tier) => tier.kode === "lt30");
  const rekomendasi = getRekomendasiFormasi().ringkasan;

  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div
        className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-lime/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-[1240px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.7fr_0.95fr]">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl"
              aria-label="Formasi.s1 — beranda"
            >
              <span className="grid h-10 w-10 place-items-center rounded-[13px] bg-lime text-ink">
                <Asterisk size={21} strokeWidth={2.6} aria-hidden="true" />
              </span>
              <span className="leading-none">
                <span className="block text-base font-extrabold tracking-[-0.03em] text-cream">
                  Formasi<span className="text-lime">.</span>s1
                </span>
                <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.16em] text-cream/50">
                  CPNS 2026 · Informatika
                </span>
              </span>
            </Link>

            <p className="mt-7 max-w-[30rem] text-balance font-display text-[2.1rem] leading-[1.08] text-cream sm:text-[2.55rem]">
              Data resmi, dirapikan untuk satu tujuan:{" "}
              <span className="italic text-lime">S-1 Informatika</span>.
            </p>
            <p className="mt-5 max-w-md text-sm leading-[1.75] text-cream/60">
              Proyek riset data independen yang merangkum formasi CPNS 2026
              dari portal SSCASN. Bukan situs resmi BKN, KemenPAN-RB, atau
              instansi mana pun.
            </p>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-cream/45">
              Jelajahi
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm font-semibold text-cream/85">
              <li>
                <Link
                  href="/#jelajah"
                  className="underline-sweep inline-flex items-center gap-2"
                >
                  Semua formasi
                  <span className="rounded-full bg-cream/10 px-2 py-0.5 font-mono text-[10px] text-cream/70">
                    {formatNumber(stats.totalFormasi)}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/s1-informatika/"
                  className="underline-sweep inline-flex items-center gap-2"
                >
                  Fokus jurusan (&lt; 10 / &lt; 20 / &lt; 30)
                  <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[10px] text-ink">
                    {formatNumber(tier30?.formasi ?? stats.totalFokus)}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href="/rekomendasi/"
                  className="underline-sweep inline-flex items-center gap-2"
                >
                  {rekomendasi.total} formasi rekomendasi
                  <span className="rounded-full bg-cream/10 px-2 py-0.5 font-mono text-[10px] text-cream/70">
                    {rekomendasi.total}
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/rasio-pelamar/" className="underline-sweep">
                  Rasio pelamar &amp; kalkulator
                </Link>
              </li>
              <li>
                <Link
                  href="/pantau/psti-ma-ri/"
                  className="underline-sweep inline-flex items-center gap-2"
                >
                  Pantau formasi PSTI MA RI
                  <span className="rounded-full bg-cream/10 px-2 py-0.5 font-mono text-[10px] text-cream/70">
                    632
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/#metodologi" className="underline-sweep">
                  Cara baca data
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-cream/45">
              Sumber &amp; verifikasi
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm font-semibold text-cream/85">
              <li>
                <a
                  href={meta.sumber.portal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-sweep inline-flex items-center gap-1.5"
                >
                  Portal daftar formasi SSCASN
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={meta.sumber.api_event}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-sweep inline-flex items-center gap-1.5"
                >
                  API event resmi
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={meta.sumber.api_formasi}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-sweep inline-flex items-center gap-1.5"
                >
                  API formasi event
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>

            <div className="mt-6 rounded-2xl border border-cream/10 bg-cream/[0.05] p-4 text-xs leading-relaxed text-cream/65">
              <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-lime">
                Snapshot data
              </span>
              <span className="mt-1.5 block">
                {meta.event.nama} · diambil{" "}
                {formatTanggalWaktu(meta.diambil_pada)}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Formasi.s1 · Data milik Badan Kepegawaian Negara RI.</p>
          <p>
            Bukan situs resmi pemerintah. Selalu verifikasi di SSCASN.
          </p>
        </div>
      </div>
    </footer>
  );
}
