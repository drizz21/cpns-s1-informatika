import Link from "next/link";
import {
  ArrowDown,
  ChevronRight,
  CircleAlert,
  Gauge,
  Users,
  UserCheck,
  Target,
} from "lucide-react";
import type { StatistikNasional } from "@/lib/rasio";
import { formatNumber, formatPersen, formatRasio } from "@/lib/format";

export function RasioHero({
  nasional,
  snapshotLabel,
}: {
  nasional: StatistikNasional;
  snapshotLabel: string;
}) {
  const tiles = [
    {
      icon: <Users size={15} strokeWidth={2.2} aria-hidden="true" />,
      label: "Total pelamar",
      value: formatNumber(nasional.pelamar),
      sub: "memilih formasi di SSCASN",
      accent: true,
    },
    {
      icon: <UserCheck size={15} strokeWidth={2.2} aria-hidden="true" />,
      label: "Sudah submit",
      value: formatNumber(nasional.submit),
      sub: `${formatPersen(nasional.persenSubmit)} dari pelamar`,
    },
    {
      icon: <Target size={15} strokeWidth={2.2} aria-hidden="true" />,
      label: "Total kebutuhan",
      value: formatNumber(nasional.kebutuhan),
      sub: `kursi di ${nasional.instansi} instansi`,
    },
    {
      icon: <Gauge size={15} strokeWidth={2.2} aria-hidden="true" />,
      label: "Rasio pelamar",
      value: formatRasio(nasional.rasioPelamar),
      sub: `submit ${formatRasio(nasional.rasioSubmit)}`,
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
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-coral/10 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 pb-16 pt-7 md:px-8 md:pb-24 md:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/45"
        >
          <Link href="/" className="transition-colors hover:text-lime">
            Beranda
          </Link>
          <ChevronRight size={12} aria-hidden="true" />
          <span className="text-cream/80">Rasio pelamar</span>
        </nav>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-12 xl:gap-16">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
              <Gauge size={12} strokeWidth={2.6} aria-hidden="true" />
              Data resmi BKN · {snapshotLabel}
            </span>

            <h1 className="mt-6 text-balance text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-cream sm:text-6xl lg:text-[4.15rem] xl:text-[4.6rem]">
              Seberapa ketat{" "}
              <span className="font-display text-[1.1em] font-normal italic leading-[0.95] tracking-[-0.025em] text-lime">
                CPNS 2026?
              </span>
            </h1>

            <p className="mt-6 max-w-[36rem] text-pretty text-[15px] leading-[1.78] text-cream/65 md:text-base">
              Rasio pelamar dan submit per instansi dari rilis resmi BKN, plus
              kalkulator untuk menghitung keketatan formasi pilihanmu sendiri.
              Angka pelamar di sini{" "}
              <strong className="font-bold text-cream">
                hanya tersedia per instansi
              </strong>{" "}
              — belum per formasi atau jabatan.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href="#kalkulator"
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-lime px-6 text-sm font-bold text-ink transition-colors hover:bg-lime-soft active:scale-[0.98]"
              >
                Hitung rasio formasi
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDown size={14} strokeWidth={2.6} aria-hidden="true" />
                </span>
              </a>
              <a
                href="#instansi"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-sm font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10 active:scale-[0.98]"
              >
                Lihat {nasional.instansi} instansi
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
                  Ringkasan nasional
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#3f8a52]"
                    aria-hidden="true"
                  />
                  {nasional.instansi} instansi
                </span>
              </div>

              <div className="mt-5 flex items-end gap-3">
                <span className="font-display text-[5.6rem] leading-[0.74] tracking-[-0.03em] text-ink">
                  {formatRasio(nasional.rasioPelamar).replace(" : 1", "")}
                </span>
                <span className="pb-1.5">
                  <span className="block text-sm font-extrabold leading-snug text-ink">
                    pelamar
                    <br />
                    per kursi
                  </span>
                  <span className="mt-0.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-moss">
                    rata-rata nasional
                  </span>
                </span>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {tiles.map((tile) => (
                  <div
                    key={tile.label}
                    className={[
                      "rounded-2xl border p-4",
                      tile.accent
                        ? "border-ink bg-ink text-cream"
                        : "border-ink/10 bg-paper/60 text-ink",
                    ].join(" ")}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={[
                          "font-mono text-[9px] font-bold uppercase tracking-[0.14em]",
                          tile.accent ? "text-lime" : "text-moss",
                        ].join(" ")}
                      >
                        {tile.label}
                      </span>
                      <span
                        className={tile.accent ? "text-lime/80" : "text-moss"}
                      >
                        {tile.icon}
                      </span>
                    </div>
                    <p
                      className={[
                        "mt-2 font-display text-[2rem] leading-[0.9] tracking-[-0.02em]",
                        tile.accent ? "text-lime" : "text-ink",
                      ].join(" ")}
                    >
                      {tile.value}
                    </p>
                    <p
                      className={[
                        "mt-1.5 text-[10px] font-semibold leading-snug",
                        tile.accent ? "text-cream/60" : "text-ink-soft",
                      ].join(" ")}
                    >
                      {tile.sub}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-ink/10 pt-4 text-[11px] leading-relaxed text-ink-soft">
                <CircleAlert
                  size={14}
                  className="mt-0.5 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <span>
                  Rasio = jumlah orang dibagi kursi. Bukan peluang lulus, dan
                  bukan persaingan di satu formasi atau jurusan tertentu.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
