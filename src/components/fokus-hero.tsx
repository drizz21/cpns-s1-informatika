import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Filter,
  Info,
  Layers,
  Star,
} from "lucide-react";
import type { Stats } from "@/lib/stats";
import type { TierStat } from "@/lib/tier";
import { formatNumber } from "@/lib/format";

export function FokusHero({
  homeStats,
  fokusStats,
  tierStats,
}: {
  homeStats: Stats;
  fokusStats: Stats;
  tierStats: TierStat[];
}) {
  const byKode = Object.fromEntries(tierStats.map((row) => [row.kode, row]));
  const tier30 = byKode.lt30;
  const tier20 = byKode.lt20;
  const tier10 = byKode.lt10 ?? {
    kode: "lt10" as const,
    batas: 10,
    label: "< 10 jurusan",
    rentang: "1–9 jurusan",
    formasi: fokusStats.totalFormasi,
    kebutuhan: fokusStats.totalKebutuhan,
    instansi: fokusStats.totalInstansi,
    eksklusif: fokusStats.totalEksklusif,
  };

  const heroStats = [
    {
      value: formatNumber(tier10.formasi),
      label: "Fokus < 10 jurusan",
      accent: true,
    },
    {
      value: formatNumber(tier20?.formasi ?? 0),
      label: "Tier < 20 jurusan",
    },
    {
      value: formatNumber(tier30?.formasi ?? 0),
      label: "Tier < 30 jurusan",
    },
    {
      value: formatNumber(fokusStats.totalEksklusif),
      label: "Hanya S-1",
    },
  ];

  const langkah = [
    {
      no: "01",
      value: homeStats.totalFormasi,
      judul: "Menerima S-1 INFORMATIKA",
      sub: "Seluruh formasi di situs ini",
      tone: "paper" as const,
    },
    {
      no: "02",
      value: tier30?.formasi ?? 0,
      judul: "Tier < 30 jurusan",
      sub: `1–29 pilihan jurusan${tier30 ? ` · ${formatNumber(tier30.kebutuhan)} kebutuhan` : ""}`,
      tone: "paper" as const,
    },
    {
      no: "03",
      value: tier20?.formasi ?? 0,
      judul: "Tier < 20 jurusan",
      sub: `1–19 pilihan jurusan${tier20 ? ` · ${formatNumber(tier20.kebutuhan)} kebutuhan` : ""}`,
      tone: "paper" as const,
    },
    {
      no: "04",
      value: tier10.formasi,
      judul: "Fokus < 10 jurusan",
      sub: `1–9 pilihan jurusan · ${formatNumber(tier10.kebutuhan)} kebutuhan`,
      tone: "ink" as const,
    },
    {
      no: "05",
      value: fokusStats.totalEksklusif,
      judul: "Hanya S-1 Informatika",
      sub: "Daftar jurusan hanya berisi S-1 INFORMATIKA",
      tone: "lime" as const,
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
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-sky/10 blur-[100px]"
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
          <span className="text-cream/80">Fokus jurusan</span>
        </nav>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12 xl:gap-16">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
              <Filter size={12} strokeWidth={2.6} aria-hidden="true" />
              Halaman khusus · S-1 Informatika
            </span>

            <h1 className="mt-6 text-balance text-[2.7rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-cream sm:text-6xl lg:text-[4.15rem] xl:text-[4.6rem]">
              Yang paling spesifik untuk{" "}
              <span className="font-display text-[1.1em] font-normal italic leading-[0.95] tracking-[-0.025em] text-lime">
                S-1 Informatika
              </span>
              <span className="text-coral">.</span>
            </h1>

            <p className="mt-6 max-w-[36rem] text-pretty text-[15px] leading-[1.78] text-cream/65 md:text-base">
              Hanya formasi yang mencantumkan{" "}
              <strong className="font-bold text-cream">S-1 INFORMATIKA</strong>,
              dipecah menjadi tiga tier pilihan jurusan:{" "}
              <strong className="font-bold text-cream">&lt; 30</strong>,{" "}
              <strong className="font-bold text-cream">&lt; 20</strong>, dan{" "}
              <strong className="font-bold text-cream">&lt; 10</strong>. Makin
              kecil tiernya, makin sedikit jurusan yang bersaing — dan daftarnya
              diurutkan dari kuota terbanyak.
            </p>

            <div className="mt-8 grid max-w-[560px] grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {heroStats.map((item) => (
                <div
                  key={item.label}
                  className="border-l border-cream/15 pl-4 odd:border-l-0 odd:pl-0 sm:odd:border-l sm:odd:pl-4 sm:first:border-l-0 sm:first:pl-0"
                >
                  <span
                    className={[
                      "block font-display text-[2.25rem] leading-[0.9] tracking-[-0.02em]",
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
                href="#daftar-fokus"
                className="group inline-flex h-[52px] items-center justify-center gap-2.5 rounded-full bg-lime px-6 text-sm font-bold text-ink transition-colors hover:bg-lime-soft active:scale-[0.98]"
              >
                Lihat {fokusStats.totalFormasi} formasi fokus &lt; 10
                <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-lime transition-transform duration-300 group-hover:translate-y-0.5">
                  <ArrowDown size={14} strokeWidth={2.6} aria-hidden="true" />
                </span>
              </a>
              <Link
                href="/#jelajah"
                className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-cream/20 bg-cream/[0.04] px-5 text-sm font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10 active:scale-[0.98]"
              >
                Lihat semua {formatNumber(homeStats.totalFormasi)} formasi
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] animate-rise [animation-delay:140ms] lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rotate-2 rounded-[34px] border border-cream/10"
            />
            <div className="relative rounded-[28px] border border-cream/10 bg-cream p-5 text-ink shadow-[0_44px_80px_-40px_rgba(0,0,0,0.75)] sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                  Tingkat kekhususan
                </span>
                <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
                  3 tier
                </span>
              </div>

              <div className="mt-5">
                {langkah.map((item, index) => {
                  const tone =
                    item.tone === "ink"
                      ? "bg-ink text-cream shadow-[0_20px_34px_-24px_rgba(16,42,34,0.9)]"
                      : item.tone === "lime"
                        ? "bg-lime text-ink"
                        : "border border-ink/10 bg-paper/65 text-ink";
                  const badge =
                    item.tone === "ink"
                      ? "bg-lime text-ink"
                      : item.tone === "lime"
                        ? "bg-ink text-lime"
                        : "border border-ink/15 bg-cream text-ink-soft";
                  const valueTone =
                    item.tone === "ink"
                      ? "text-lime"
                      : item.tone === "lime"
                        ? "text-ink"
                        : "text-ink";
                  return (
                    <div key={item.no}>
                      {index > 0 ? (
                        <div
                          className="relative ml-[35px] h-5"
                          aria-hidden="true"
                        >
                          <span className="absolute left-0 top-0 h-full w-px bg-ink/15" />
                          <ChevronDown
                            size={13}
                            className="absolute -left-[6px] bottom-0 text-moss"
                          />
                        </div>
                      ) : null}
                      <div className={`flex items-center gap-4 rounded-2xl p-3.5 sm:p-4 ${tone}`}>
                        <span
                          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full font-mono text-[10px] font-bold ${badge}`}
                        >
                          {item.no}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="flex items-baseline gap-2">
                            <span
                              className={`font-display text-[2rem] leading-[0.8] tracking-[-0.02em] ${valueTone}`}
                            >
                              {formatNumber(item.value)}
                            </span>
                            <span
                              className={[
                                "text-[11px] font-extrabold uppercase tracking-[0.08em]",
                                item.tone === "ink"
                                  ? "text-cream/70"
                                  : item.tone === "lime"
                                    ? "text-ink/65"
                                    : "text-ink-soft",
                              ].join(" ")}
                            >
                              formasi
                            </span>
                          </p>
                          <p
                            className={[
                              "mt-1.5 text-[13px] font-bold leading-snug",
                              item.tone === "ink" ? "text-cream" : "text-ink",
                            ].join(" ")}
                          >
                            {item.judul}
                          </p>
                          <p
                            className={[
                              "mt-0.5 text-[11px] leading-relaxed",
                              item.tone === "ink"
                                ? "text-cream/55"
                                : item.tone === "lime"
                                  ? "text-ink/65"
                                  : "text-ink-soft",
                            ].join(" ")}
                          >
                            {item.sub}
                          </p>
                        </div>
                        {item.tone === "paper" && item.no === "01" ? (
                          <Layers
                            size={17}
                            className="hidden shrink-0 text-moss sm:block"
                            aria-hidden="true"
                          />
                        ) : null}
                        {item.tone === "ink" ? (
                          <Filter
                            size={17}
                            className="hidden shrink-0 text-lime sm:block"
                            aria-hidden="true"
                          />
                        ) : null}
                        {item.tone === "lime" ? (
                          <Star
                            size={17}
                            fill="currentColor"
                            className="hidden shrink-0 text-ink sm:block"
                            aria-hidden="true"
                          />
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex items-start gap-2 border-t border-ink/10 pt-4 text-[11px] leading-relaxed text-ink-soft">
                <Info
                  size={14}
                  className="mt-0.5 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <span>
                  Setiap formasi di halaman ini wajib mencantumkan{" "}
                  <strong className="font-bold text-ink">S-1 INFORMATIKA</strong>
                  . Tier dihitung dari banyaknya pilihan jurusan pada kualifikasi
                  pendidikan data resmi.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
