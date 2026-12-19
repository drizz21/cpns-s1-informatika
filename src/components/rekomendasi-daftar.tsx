"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Info,
  MapPin,
  RotateCcw,
  Star,
  Trophy,
} from "lucide-react";
import type {
  RekomendasiFormasi,
  RingkasanRekomendasi,
} from "@/lib/estimasi";
import { tierJurusan, tierLabel } from "@/lib/tier";
import {
  formatDesimal,
  formatNumber,
  formatRasio,
  kategoriBadgeClass,
  kategoriDotClass,
} from "@/lib/format";

function komponenUtama(item: RekomendasiFormasi): {
  label: string;
  nilai: number;
} {
  const { kuota, jurusan, rasio } = item.komponen;
  if (kuota >= jurusan && kuota >= rasio) return { label: "kuota", nilai: kuota };
  if (jurusan >= rasio) return { label: "pilihan jurusan", nilai: jurusan };
  return { label: "estimasi rasio", nilai: rasio };
}

function tierBadgeClass(jumlahJurusan: number): string {
  const tier = tierJurusan(jumlahJurusan);
  if (tier === "lt10") return "bg-lime text-ink";
  if (tier === "lt20") return "border border-ink/15 bg-white/70 text-ink";
  if (tier === "lt30") return "border border-ink/15 bg-paper text-ink-soft";
  return "border border-dashed border-ink/20 bg-transparent text-ink-soft";
}

export function RekomendasiDaftar({
  items,
  ringkasan,
}: {
  items: RekomendasiFormasi[];
  ringkasan: RingkasanRekomendasi;
}) {
  const [instansi, setInstansi] = useState<string>("semua");

  const filtered = useMemo(
    () =>
      instansi === "semua"
        ? items
        : items.filter((item) => item.formasi.instansi === instansi),
    [items, instansi],
  );

  return (
    <section
      id="daftar-rekomendasi"
      className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Daftar berperingkat · {ringkasan.total} formasi ·{" "}
              {formatNumber(ringkasan.kursi)} kursi
            </p>
            <h2 className="mt-3 max-w-[42rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              {ringkasan.total} formasi yang paling{" "}
              <span className="font-display font-normal italic text-ink-soft">
                masuk akal diincar.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Peringkat dari skor 0–100: 40% kuota, 30% sedikitnya pilihan
            jurusan, 30% estimasi rasio. Klik kartu untuk membuka detail dan
            persyaratan resmi formasi.
          </p>
        </div>

        <div className="mt-7 rounded-[24px] border border-ink/10 bg-cream/75 p-4 shadow-card backdrop-blur-sm sm:p-5">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Saring rekomendasi per instansi"
          >
            <button
              type="button"
              onClick={() => setInstansi("semua")}
              aria-pressed={instansi === "semua"}
              className={[
                "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition-colors",
                instansi === "semua"
                  ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                  : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
              ].join(" ")}
            >
              Semua instansi
              <span
                className={[
                  "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                  instansi === "semua" ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                ].join(" ")}
              >
                {ringkasan.total}
              </span>
            </button>
            {ringkasan.perInstansi.map((row) => {
              const active = instansi === row.instansi;
              return (
                <button
                  key={row.instansi}
                  type="button"
                  onClick={() => setInstansi(row.instansi)}
                  aria-pressed={active}
                  className={[
                    "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition-colors",
                    active
                      ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                      : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
                  ].join(" ")}
                >
                  {row.singkat}
                  <span
                    className={[
                      "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                      active ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                    ].join(" ")}
                  >
                    {row.formasi}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-4 text-[12px] leading-relaxed text-ink-soft sm:flex-row sm:items-center sm:justify-between">
            <p aria-live="polite">
              Menampilkan{" "}
              <strong className="font-bold text-ink">{filtered.length}</strong>{" "}
              dari {ringkasan.total} formasi
              {instansi === "semua"
                ? ""
                : ` · ${ringkasan.perInstansi.find((row) => row.instansi === instansi)?.singkat ?? ""}`}
              . Peringkat tidak berubah saat disaring.
            </p>
            {instansi !== "semua" ? (
              <button
                type="button"
                onClick={() => setInstansi("semua")}
                className="inline-flex h-8 shrink-0 items-center gap-1.5 self-start rounded-full border border-ink/15 bg-paper/70 px-3 text-[11px] font-bold text-ink transition-colors hover:border-ink/35 sm:self-auto"
              >
                <RotateCcw size={12} aria-hidden="true" />
                Semua instansi
              </button>
            ) : null}
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {filtered.map((item) => {
            const { formasi } = item;
            const kuat = komponenUtama(item);
            const tier = tierJurusan(formasi.jumlah_jurusan);
            const isTop3 = item.peringkat <= 3;
            return (
              <article
                key={formasi.id}
                className={[
                  "group card-lift relative flex h-full flex-col overflow-hidden rounded-[24px] border p-5 shadow-card hover:border-ink/25 sm:p-6",
                  isTop3
                    ? "border-ink/15 bg-cream"
                    : "border-ink/10 bg-cream/80",
                ].join(" ")}
              >
                {isTop3 ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-lime/35 blur-2xl"
                  />
                ) : null}

                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <span
                      className={[
                        "grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-mono text-[13px] font-extrabold leading-none",
                        item.peringkat === 1
                          ? "bg-lime text-ink"
                          : isTop3
                            ? "bg-ink text-lime"
                            : "border border-ink/10 bg-paper text-ink-soft",
                      ].join(" ")}
                      aria-label={`Peringkat ${item.peringkat}`}
                    >
                      {String(item.peringkat).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-moss">
                        <span className="rounded-md bg-ink px-1.5 py-0.5 text-cream">
                          {formasi.instansi_singkat}
                        </span>
                        <span className="truncate">{formasi.instansi}</span>
                      </p>
                      <h3 className="mt-2 text-pretty text-[18px] font-extrabold leading-[1.25] tracking-[-0.025em] text-ink">
                        <Link
                          href={`/formasi/${formasi.id}/`}
                          className="after:absolute after:inset-0 after:rounded-[24px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink"
                        >
                          {formasi.nama_jabatan}
                        </Link>
                      </h3>
                    </div>
                  </div>

                  <div className="shrink-0 rounded-2xl border border-ink/10 bg-paper/75 px-3.5 py-2.5 text-right">
                    <span className="block font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Skor total
                    </span>
                    <span className="mt-1 flex items-baseline justify-end gap-1">
                      <span className="font-display text-[2rem] leading-[0.8] tracking-[-0.02em] text-ink">
                        {formatDesimal(item.skorBulat)}
                      </span>
                      <span className="font-mono text-[9px] font-bold text-ink-soft">
                        /100
                      </span>
                    </span>
                  </div>
                </div>

                <p className="relative mt-3 flex items-start gap-1.5 text-[12.5px] leading-[1.55] text-ink-soft">
                  <MapPin
                    size={14}
                    className="mt-0.5 shrink-0 text-moss"
                    aria-hidden="true"
                  />
                  <span className="line-clamp-2">{formasi.lokasi_ringkas}</span>
                </p>

                <div className="relative mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#bdd8b3] bg-[#e7f2df] px-2.5 py-1 text-[10px] font-bold leading-none text-[#214c30]">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#3f7a4d]"
                      aria-hidden="true"
                    />
                    {formasi.jenis_formasi_label}
                  </span>
                  <span
                    className={[
                      "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold leading-none",
                      tierBadgeClass(formasi.jumlah_jurusan),
                    ].join(" ")}
                  >
                    {tier ? tierLabel(tier) : "≥ 30 jurusan"}
                  </span>
                  {formasi.hanya_s1_informatika ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold leading-none text-lime">
                      <Star size={9} fill="currentColor" aria-hidden="true" />
                      Hanya S-1 Informatika
                    </span>
                  ) : null}
                  {item.estKategori ? (
                    <span
                      className={[
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
                        kategoriBadgeClass(item.estKategori),
                      ].join(" ")}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(item.estKategori)}`}
                        aria-hidden="true"
                      />
                      Estimasi {item.estKategoriLabel?.toLowerCase()}
                    </span>
                  ) : null}
                </div>

                <div className="relative mt-4 grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl border border-ink/10 bg-paper/60 p-3">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Kuota
                    </p>
                    <p className="mt-1.5 font-display text-[1.9rem] leading-[0.85] tracking-[-0.02em] text-ink">
                      {formatNumber(formasi.jumlah)}
                    </p>
                    <p className="mt-1 text-[10px] text-ink-soft">kursi</p>
                  </div>
                  <div className="rounded-2xl border border-ink/10 bg-paper/60 p-3">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Pilihan jurusan
                    </p>
                    <p className="mt-1.5 font-display text-[1.9rem] leading-[0.85] tracking-[-0.02em] text-ink">
                      {formasi.jumlah_jurusan}
                    </p>
                    <p className="mt-1 text-[10px] text-ink-soft">jurusan</p>
                  </div>
                  <div className="rounded-2xl border border-ink/10 bg-lime-soft/70 p-3">
                    <p className="flex items-center gap-1 font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                      Estimasi rasio
                      <span className="rounded bg-amber/25 px-1 py-px text-[8px] font-bold tracking-normal text-ink normal-case">
                        est.
                      </span>
                    </p>
                    <p className="mt-1.5 font-display text-[1.9rem] leading-[0.85] tracking-[-0.02em] text-ink">
                      {formatRasio(item.estRasioBulat)}
                    </p>
                    <p className="mt-1 text-[10px] text-ink-soft">
                      submit · bukan BKN
                    </p>
                  </div>
                </div>

                <div className="relative mt-4 rounded-2xl border border-ink/10 bg-paper/55 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-moss">
                      Rincian skor
                    </p>
                    <p className="inline-flex items-center gap-1 font-mono text-[9px] font-semibold text-ink-soft">
                      <Trophy size={11} className="text-moss" aria-hidden="true" />
                      Kekuatan utama: {kuat.label} (
                      {formatDesimal(kuat.nilai)})
                    </p>
                  </div>
                  <div className="mt-3 space-y-2">
                    {[
                      {
                        label: "Kuota",
                        bobot: "40%",
                        nilai: item.komponen.kuota,
                        warna: "bg-ink",
                      },
                      {
                        label: "Sedikitnya jurusan",
                        bobot: "30%",
                        nilai: item.komponen.jurusan,
                        warna: "bg-moss",
                      },
                      {
                        label: "Estimasi rasio",
                        bobot: "30%",
                        nilai: item.komponen.rasio,
                        warna: "bg-[#8fb43a]",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1"
                      >
                        <span className="text-[11px] font-semibold text-ink-soft">
                          {row.label}{" "}
                          <span className="font-mono text-[9px] text-moss">
                            ({row.bobot})
                          </span>
                        </span>
                        <span className="font-mono text-[11px] font-bold text-ink">
                          {formatDesimal(row.nilai)}
                        </span>
                        <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-paper-deep">
                          <span
                            className={`block h-full rounded-full ${row.warna}`}
                            style={{
                              width: `${Math.max(2, Math.min(100, Math.round(row.nilai)))}%`,
                            }}
                          />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative mt-auto flex items-center justify-between gap-3 pt-4">
                  <p className="text-[11px] leading-snug text-ink-soft">
                    Rasio resmi instansi{" "}
                    <strong className="font-mono font-bold text-ink">
                      {formatRasio(Math.round(item.rasioInstansi * 10) / 10)}
                    </strong>{" "}
                    <span className="text-moss">
                      (kategori {item.kategoriInstansiLabel.toLowerCase()})
                    </span>
                  </p>
                  <span
                    aria-hidden="true"
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 bg-white/60 text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-lime"
                  >
                    <ArrowUpRight size={15} strokeWidth={2.2} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-cream/70 px-4 py-3.5 text-[12px] leading-relaxed text-ink-soft">
          <Info size={14} className="mt-0.5 shrink-0 text-moss" aria-hidden="true" />
          <span>
            <strong className="font-bold text-ink">
              Skor dan estimasi rasio bukan data resmi BKN.
            </strong>{" "}
            Keduanya model situs ini untuk membandingkan formasi S-1 Informatika
            secara relatif. Kuota, pilihan jurusan, jenis formasi, lokasi, dan
            persyaratan berasal dari data resmi SSCASN/BKN. Selalu cek
            pengumuman resmi sebelum mendaftar.
          </span>
        </p>
      </div>
    </section>
  );
}
