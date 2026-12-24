import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  Info,
  Star,
} from "lucide-react";
import type { RingkasanRekomendasi } from "@/lib/estimasi";
import { formatDesimal, formatNumber } from "@/lib/format";

export function RekomendasiHero({
  ringkasan,
  snapshotLabel,
  totalFormasi,
}: {
  ringkasan: RingkasanRekomendasi;
  snapshotLabel: string;
  totalFormasi: number;
}) {
  const stats = [
    {
      value: formatNumber(ringkasan.total),
      label: "Formasi terpilih",
      accent: true,
    },
    {
      value: formatNumber(ringkasan.kursi),
      label: "Total kursi",
    },
    {
      value: String(ringkasan.instansi),
      label: "Instansi",
    },
    {
      value: `${formatDesimal(ringkasan.estMin)}–${formatDesimal(ringkasan.estMaks)}`,
      label: "Estimasi rasio",
    },
  ];

  return (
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
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-amber/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-14 pt-7 md:px-8 md:pb-20 md:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/45"
        >
          <Link href="/" className="transition-colors hover:text-lime">
            Beranda
          </Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span className="text-cream/80">Rekomendasi {ringkasan.total}</span>
        </nav>

        <div className="mt-9 grid items-end gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
              <Star size={12} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
              Halaman khusus · {ringkasan.total} formasi pilihan
            </span>

            <h1 className="mt-6 text-balance text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-cream sm:text-6xl lg:text-[4.05rem]">
              Kuota besar, jurusan sedikit,{" "}
              <span className="font-display text-[1.08em] font-normal italic leading-[0.95] tracking-[-0.025em] text-lime">
                tidak terlalu bersaing.
              </span>
            </h1>

            <p className="mt-6 max-w-[38rem] text-pretty text-[15px] leading-[1.78] text-cream/65 md:text-base">
              {ringkasan.total} formasi CPNS 2026 untuk{" "}
              <strong className="font-bold text-cream">S-1 Informatika</strong>{" "}
              yang dipilih dari {formatNumber(totalFormasi)} formasi: semuanya
              formasi Umum, kuota minimal {ringkasan.batas.kuotaMin} kursi, dan
              estimasi rasionya di bawah {ringkasan.batas.estimasiMaks} : 1.
              Skor serta estimasi dihitung situs ini — bukan angka resmi BKN.
            </p>

            <div className="mt-8 grid max-w-[600px] grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {stats.map((item) => (
                <div
                  key={item.label}
                  className="border-l border-cream/15 pl-4 odd:border-l-0 odd:pl-0 sm:odd:border-l sm:odd:pl-4 sm:first:border-l-0 sm:first:pl-0"
                >
                  <span
                    className={[
                      "block font-display leading-[0.9] tracking-[-0.02em]",
                      item.label === "Estimasi rasio"
                        ? "text-[1.9rem] sm:text-[2rem]"
                        : "text-[2.25rem]",
                      item.accent ? "text-lime" : "text-cream",
                    ].join(" ")}
                  >
                    {item.value}
                  </span>
                  <span className="mt-2 block font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-cream/45">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#daftar-rekomendasi"
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-lime px-6 text-sm font-bold text-ink transition-colors hover:bg-lime-soft active:scale-[0.98]"
              >
                Lihat {ringkasan.total} formasi berperingkat
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDown size={14} strokeWidth={2.6} aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/rasio-pelamar/"
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-sm font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10 active:scale-[0.98]"
              >
                Lihat rasio resmi BKN
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          <aside className="relative rounded-[28px] border border-cream/10 bg-cream p-5 text-ink shadow-[0_44px_80px_-40px_rgba(0,0,0,0.75)] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                Status data
              </span>
              <span className="rounded-full bg-lime px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink">
                Estimasi situs
              </span>
            </div>

            <dl className="mt-4 space-y-3 text-[13px] leading-relaxed">
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                <dt className="text-ink-soft">Data formasi</dt>
                <dd className="text-right font-bold text-ink">
                  Resmi SSCASN/BKN
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                <dt className="text-ink-soft">Rasio pelamar instansi</dt>
                <dd className="text-right font-bold text-ink">
                  Resmi BKN · {snapshotLabel}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-3">
                <dt className="text-ink-soft">Estimasi per formasi</dt>
                <dd className="text-right font-bold text-ink">
                  Model relatif situs ini
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4">
                <dt className="text-ink-soft">Pool kandidat</dt>
                <dd className="text-right font-bold text-ink">
                  {formatNumber(ringkasan.pool)} formasi
                </dd>
              </div>
            </dl>

            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-ink/10 bg-paper/70 px-3.5 py-3 text-[11.5px] leading-relaxed text-ink-soft">
              <Info
                size={14}
                className="mt-0.5 shrink-0 text-moss"
                aria-hidden="true"
              />
              <p>
                BKN belum merilis jumlah pelamar per formasi. Estimasi rasio di
                halaman ini adalah perkiraan relatif di dalam instansi, bukan
                peluang lulus dan bukan angka resmi.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
