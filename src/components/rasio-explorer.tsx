"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  Filter,
  GraduationCap,
  Info,
  MapPin,
  RotateCcw,
  SearchX,
  Star,
  TrendingUp,
} from "lucide-react";
import type { StatistikInstansiLengkap } from "@/lib/rasio";
import {
  bulat1,
  hitungPersen,
  hitungRasio,
} from "@/lib/rasio";
import type { FormasiInformatikaRingkas } from "@/lib/estimasi";
import { tierJurusan } from "@/lib/tier";
import {
  formatDesimal,
  formatNumber,
  formatPersen,
  formatRasio,
  kategoriBadgeClass,
  kategoriBarClass,
  kategoriDotClass,
} from "@/lib/format";
import { ExclusiveBadge } from "@/components/badges";
import { FilterSelect, SearchField } from "@/components/explorer-ui";

type SortKey =
  | "rasio-submit"
  | "rasio-pelamar"
  | "pelamar"
  | "submit"
  | "kebutuhan"
  | "persen"
  | "nama";

type KategoriFilter = "semua" | string;

function KategoriBadge({
  kode,
  label,
  className = "",
}: {
  kode: string;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={[
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
        kategoriBadgeClass(kode),
        className,
      ].join(" ")}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(kode)}`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function RasioExplorer({
  instansi,
  ambang,
  formasiByInstansi,
}: {
  instansi: StatistikInstansiLengkap[];
  ambang: Array<{ kode: string; label: string }>;
  formasiByInstansi: Record<string, FormasiInformatikaRingkas[]>;
}) {
  const searchId = useId();
  const sortId = useId();

  const [query, setQuery] = useState("");
  const [kategori, setKategori] = useState<KategoriFilter>("semua");
  const [sort, setSort] = useState<SortKey>("rasio-submit");
  const [desc, setDesc] = useState(true);
  const [hanyaInformatika, setHanyaInformatika] = useState(false);
  const [terbuka, setTerbuka] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { semua: instansi.length };
    for (const row of instansi) {
      map[row.kategori] = (map[row.kategori] ?? 0) + 1;
    }
    return map;
  }, [instansi]);

  const jumlahInformatika = useMemo(
    () => instansi.filter((row) => row.informatika).length,
    [instansi],
  );

  const maxRasio = useMemo(
    () => Math.max(...instansi.map((row) => row.rasioPelamar), 1),
    [instansi],
  );

  const terms = useMemo(
    () =>
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [query],
  );

  const filtered = useMemo(() => {
    const rows = instansi.filter((row) => {
      if (kategori !== "semua" && row.kategori !== kategori) return false;
      if (hanyaInformatika && !row.informatika) return false;
      if (terms.length === 0) return true;
      const haystack = `${row.nama} ${row.singkat}`.toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    const factor = desc ? -1 : 1;
    return [...rows].sort((a, b) => {
      switch (sort) {
        case "rasio-submit":
          return factor * (a.rasioSubmit - b.rasioSubmit) || b.pelamar - a.pelamar;
        case "rasio-pelamar":
          return factor * (a.rasioPelamar - b.rasioPelamar) || b.pelamar - a.pelamar;
        case "pelamar":
          return factor * (a.pelamar - b.pelamar);
        case "submit":
          return factor * (a.submit - b.submit);
        case "kebutuhan":
          return factor * (a.kebutuhan - b.kebutuhan);
        case "persen":
          return factor * (a.persenSubmit - b.persenSubmit);
        case "nama":
          return factor * a.nama.localeCompare(b.nama, "id");
        default:
          return 0;
      }
    });
  }, [instansi, kategori, hanyaInformatika, terms, sort, desc]);

  const filterAktif =
    (query.trim() ? 1 : 0) +
    (kategori !== "semua" ? 1 : 0) +
    (hanyaInformatika ? 1 : 0);

  const reset = () => {
    setQuery("");
    setKategori("semua");
    setHanyaInformatika(false);
  };

  const sortOptions = [
    { value: "rasio-submit", label: "Rasio submit" },
    { value: "rasio-pelamar", label: "Rasio pelamar" },
    { value: "pelamar", label: "Jumlah pelamar" },
    { value: "submit", label: "Jumlah submit" },
    { value: "kebutuhan", label: "Kebutuhan (kursi)" },
    { value: "persen", label: "Persentase submit" },
    { value: "nama", label: "Nama instansi" },
  ];

  const kategoriChips: Array<{ value: KategoriFilter; label: string }> = [
    { value: "semua", label: "Semua" },
    ...ambang.map((item) => ({ value: item.kode, label: item.label })),
  ];

  return (
    <section
      id="instansi"
      className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Tabel rasio · {instansi.length} instansi
            </p>
            <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Instansi mana yang{" "}
              <span className="font-display font-normal italic text-ink-soft">
                paling ketat?
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Cari instansi, saring per kategori, atau urutkan ulang. Klik baris
            untuk membuka daftar formasi S-1 Informatika di instansi itu
            (lengkap dengan estimasi rasio per formasi) beserta riwayat rilis
            BKN-nya.
          </p>
        </div>

        <div className="mt-8 rounded-[24px] border border-ink/10 bg-cream/75 p-4 shadow-card backdrop-blur-sm sm:p-5">
          <div className="grid gap-3 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_auto] md:items-end">
            <SearchField
              id={searchId}
              label="Cari instansi"
              value={query}
              onChange={setQuery}
              placeholder="Nama instansi atau singkatan..."
            />
            <FilterSelect
              id={sortId}
              label="Urutkan"
              value={sort}
              onChange={(value) => setSort(value as SortKey)}
              options={sortOptions}
            />
            <button
              type="button"
              onClick={() => setDesc((value) => !value)}
              aria-label={desc ? "Urutan menurun, klik untuk membalik" : "Urutan menaik, klik untuk membalik"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-ink/15 bg-white/85 px-4 text-xs font-bold text-ink transition-colors hover:border-ink/30 hover:bg-white"
            >
              {desc ? (
                <ArrowDown size={14} aria-hidden="true" />
              ) : (
                <ArrowUp size={14} aria-hidden="true" />
              )}
              {desc ? "Terbesar dulu" : "Terkecil dulu"}
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-4 xl:flex-row xl:items-center xl:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter kategori keketatan"
            >
              {kategoriChips.map((chip) => {
                const active = kategori === chip.value;
                return (
                  <button
                    key={chip.value}
                    type="button"
                    onClick={() => setKategori(chip.value)}
                    aria-pressed={active}
                    className={[
                      "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition-colors",
                      active
                        ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                        : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
                    ].join(" ")}
                  >
                    {chip.label}
                    <span
                      className={[
                        "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                        active ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                      ].join(" ")}
                    >
                      {counts[chip.value] ?? 0}
                    </span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setHanyaInformatika((value) => !value)}
                aria-pressed={hanyaInformatika}
                className={[
                  "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition-colors",
                  hanyaInformatika
                    ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                    : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
                ].join(" ")}
              >
                <Filter size={12} aria-hidden="true" />
                Punya formasi S-1 Informatika
                <span
                  className={[
                    "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                    hanyaInformatika ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                  ].join(" ")}
                >
                  {jumlahInformatika}
                </span>
              </button>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-moss">
              Klik baris untuk daftar formasi &amp; riwayat
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-ink-soft" aria-live="polite">
            Menampilkan{" "}
            <span className="font-bold text-ink">{filtered.length}</span> dari{" "}
            <span className="font-bold text-ink">{instansi.length}</span> instansi
            {filterAktif > 0 ? " yang cocok" : ""}
          </p>
          {filterAktif > 0 ? (
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-cream/70 px-3.5 text-xs font-bold text-ink transition-colors hover:border-ink/35 hover:bg-cream"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset {filterAktif} filter
            </button>
          ) : null}
        </div>

        {filtered.length > 0 ? (
          <>
            {/* Tabel desktop */}
            <div className="relative mt-4 hidden overflow-hidden rounded-[24px] border border-ink/10 bg-cream shadow-card lg:block [contain:paint]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1040px] border-collapse text-left">
                  <caption className="sr-only">
                    Jumlah pelamar, submit, kebutuhan, dan rasio CPNS 2026 per
                    instansi
                  </caption>
                  <thead>
                    <tr className="border-b border-ink/10 bg-paper/60 font-mono text-[9px] uppercase tracking-[0.12em] text-ink-soft">
                      <th scope="col" className="px-4 py-3.5 font-bold">
                        Instansi
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">
                        Pelamar
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">
                        Submit
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">
                        Kebutuhan
                      </th>
                      <th scope="col" className="px-4 py-3.5 font-bold whitespace-nowrap">
                        Rasio pelamar
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">
                        Rasio submit
                      </th>
                      <th scope="col" className="px-4 py-3.5 font-bold">
                        Kategori
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold whitespace-nowrap">
                        S-1 Informatika
                      </th>
                      <th scope="col" className="px-4 py-3.5 text-right font-bold">
                        <span className="sr-only">Formasi &amp; riwayat</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row, index) => {
                      const buka = terbuka === row.singkat;
                      return (
                        <FragmentRow
                          key={row.singkat}
                          row={row}
                          index={index}
                          buka={buka}
                          maxRasio={maxRasio}
                          formasi={formasiByInstansi[row.nama] ?? []}
                          onToggle={() =>
                            setTerbuka((current) =>
                              current === row.singkat ? null : row.singkat,
                            )
                          }
                        />
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Kartu mobile */}
            <div className="mt-4 space-y-3 lg:hidden">
              {filtered.map((row, index) => {
                const buka = terbuka === row.singkat;
                return (
                  <article
                    key={row.singkat}
                    className="rounded-[22px] border border-ink/10 bg-cream p-4 shadow-card"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={[
                            "grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[10px] font-bold",
                            index === 0
                              ? "bg-ink text-lime"
                              : "bg-paper text-ink-soft",
                          ].join(" ")}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <p className="text-[14px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                            {row.singkat}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug text-ink-soft">
                            {row.nama}
                          </p>
                        </div>
                      </div>
                      <KategoriBadge kode={row.kategori} label={row.kategoriLabel} />
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-paper/70 p-3">
                        <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                          Rasio submit
                        </p>
                        <p className="mt-1 font-mono text-[16px] font-bold leading-none text-ink">
                          {formatRasio(bulat1(row.rasioSubmit))}
                        </p>
                        <p className="mt-1 text-[10px] text-ink-soft">
                          pelamar {formatRasio(bulat1(row.rasioPelamar))}
                        </p>
                      </div>
                      <div className="rounded-xl bg-paper/70 p-3">
                        <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                          Pelamar / submit
                        </p>
                        <p className="mt-1 font-mono text-[13px] font-bold leading-none text-ink">
                          {formatNumber(row.pelamar)}
                        </p>
                        <p className="mt-1 text-[10px] text-ink-soft">
                          submit {formatNumber(row.submit)} (
                          {formatPersen(row.persenSubmit)})
                        </p>
                      </div>
                      <div className="rounded-xl bg-paper/70 p-3">
                        <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                          Kebutuhan
                        </p>
                        <p className="mt-1 font-mono text-[13px] font-bold leading-none text-ink">
                          {formatNumber(row.kebutuhan)}
                        </p>
                        <p className="mt-1 text-[10px] text-ink-soft">kursi</p>
                      </div>
                      <div className="rounded-xl bg-paper/70 p-3">
                        <p className="font-mono text-[8px] font-bold uppercase tracking-[0.12em] text-moss">
                          S-1 Informatika
                        </p>
                        {row.informatika ? (
                          <>
                            <p className="mt-1 font-mono text-[13px] font-bold leading-none text-ink">
                              {row.informatika.formasi} formasi
                            </p>
                            <p className="mt-1 text-[10px] text-ink-soft">
                              {formatNumber(row.informatika.kebutuhan)} kebutuhan
                            </p>
                          </>
                        ) : (
                          <p className="mt-1 text-[11px] font-semibold text-ink-soft">
                            Tidak ada
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-paper-deep">
                      <span
                        className={`block h-full rounded-full ${kategoriBarClass(row.kategori)}`}
                        style={{
                          width: `${Math.max(3, Math.round((row.rasioPelamar / maxRasio) * 100))}%`,
                        }}
                      />
                    </div>

                    {(() => {
                      const daftar = formasiByInstansi[row.nama] ?? [];
                      const adaFormasi = daftar.length > 0;
                      const adaRiwayat = Boolean(
                        row.riwayat && row.riwayat.length > 0,
                      );
                      if (!adaFormasi && !adaRiwayat) return null;
                      return (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setTerbuka((current) =>
                                current === row.singkat ? null : row.singkat,
                              )
                            }
                            aria-expanded={buka}
                            aria-controls={`panel-mobile-${row.singkat}`}
                            className="mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-full border border-ink/15 bg-paper/70 text-[11px] font-bold text-ink transition-colors hover:border-ink/35"
                          >
                            {adaFormasi ? (
                              <GraduationCap size={13} aria-hidden="true" />
                            ) : (
                              <TrendingUp size={12} aria-hidden="true" />
                            )}
                            {adaFormasi
                              ? buka
                                ? "Tutup formasi & riwayat"
                                : `Lihat ${row.informatika?.formasi ?? daftar.length} formasi S-1 Informatika & riwayat`
                              : buka
                                ? "Tutup riwayat"
                                : "Lihat riwayat rilis BKN"}
                            <ChevronDown
                              size={13}
                              aria-hidden="true"
                              className={
                                buka
                                  ? "rotate-180 transition-transform"
                                  : "transition-transform"
                              }
                            />
                          </button>
                          {buka ? (
                            <div
                              id={`panel-mobile-${row.singkat}`}
                              className="mt-3"
                            >
                              <DetailPanel row={row} formasi={daftar} />
                            </div>
                          ) : null}
                        </>
                      );
                    })()}
                  </article>
                );
              })}
            </div>
          </>
        ) : (
          <div className="mt-5 rounded-[24px] border border-dashed border-ink/20 bg-cream/60 px-6 py-16 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-paper text-ink-soft">
              <SearchX size={20} aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-ink">
              Tidak ada instansi yang cocok
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
              Coba hapus filter kategori, matikan filter S-1 Informatika, atau
              gunakan kata kunci yang lebih umum.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
            >
              <RotateCcw size={13} aria-hidden="true" />
              Reset semua filter
            </button>
          </div>
        )}

        <p className="mt-6 text-xs leading-relaxed text-ink-soft">
          Kategori keketatan adalah klasifikasi situs ini berdasarkan rasio
          submit, bukan kategori resmi BKN. Angka pelamar dan submit berasal
          dari rilis resmi BKN; angka kebutuhan dihitung dari data formasi
          resmi event Seleksi CASN Nasional 2026. Rasio instansi bukan peluang
          lulus dan bukan persaingan per jabatan. Estimasi rasio per formasi di
          dalam panel adalah model relatif situs ini (dijelaskan di bagian
          metodologi), bukan angka resmi BKN.
        </p>
      </div>
    </section>
  );
}

function FragmentRow({
  row,
  index,
  buka,
  maxRasio,
  formasi,
  onToggle,
}: {
  row: StatistikInstansiLengkap;
  index: number;
  buka: boolean;
  maxRasio: number;
  formasi: FormasiInformatikaRingkas[];
  onToggle: () => void;
}) {
  const adaFormasi = formasi.length > 0;
  const bisaBuka =
    adaFormasi || Boolean(row.riwayat && row.riwayat.length > 0);
  const panelId = `panel-instansi-${row.singkat}`;
  return (
    <>
      <tr
        onClick={bisaBuka ? onToggle : undefined}
        className={[
          "border-b border-ink/10 text-[13px] transition-colors",
          bisaBuka ? "cursor-pointer hover:bg-paper/50" : "",
          buka ? "bg-paper/60" : "",
        ].join(" ")}
      >
        <th scope="row" className="px-4 py-4 text-left font-normal">
          <div className="flex items-start gap-3">
            <span
              className={[
                "grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[10px] font-bold",
                index === 0 ? "bg-ink text-lime" : "bg-paper text-ink-soft",
              ].join(" ")}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="min-w-0">
              <span className="block text-[13px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                {row.singkat}
              </span>
              <span className="mt-0.5 block max-w-[220px] truncate text-[11px] text-ink-soft" title={row.nama}>
                {row.nama}
              </span>
            </span>
          </div>
        </th>
        <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-[12px] font-bold text-ink">
          {formatNumber(row.pelamar)}
        </td>
        <td className="whitespace-nowrap px-4 py-4 text-right">
          <span className="block font-mono text-[12px] font-bold text-ink">
            {formatNumber(row.submit)}
          </span>
          <span className="mt-0.5 block font-mono text-[10px] text-ink-soft">
            {formatPersen(row.persenSubmit)}
          </span>
        </td>
        <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-[12px] font-bold text-ink">
          {formatNumber(row.kebutuhan)}
        </td>
        <td className="px-4 py-4">
          <div className="flex items-center gap-3">
            <span className="w-[68px] shrink-0 font-mono text-[12px] font-bold text-ink">
              {formatRasio(bulat1(row.rasioPelamar))}
            </span>
            <span className="h-1.5 w-[110px] overflow-hidden rounded-full bg-paper-deep">
              <span
                className={`block h-full rounded-full ${kategoriBarClass(row.kategori)}`}
                style={{
                  width: `${Math.max(3, Math.round((row.rasioPelamar / maxRasio) * 100))}%`,
                }}
              />
            </span>
          </div>
        </td>
        <td className="whitespace-nowrap px-4 py-4 text-right font-mono text-[13px] font-bold text-ink">
          {formatRasio(bulat1(row.rasioSubmit))}
        </td>
        <td className="px-4 py-4">
          <KategoriBadge kode={row.kategori} label={row.kategoriLabel} />
        </td>
        <td className="whitespace-nowrap px-4 py-4 text-right">
          {row.informatika ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onToggle();
              }}
              aria-expanded={buka}
              aria-controls={panelId}
              className={[
                "group inline-flex flex-col items-end rounded-lg px-2 py-1 text-right transition-colors hover:bg-lime-soft",
                buka ? "bg-lime-soft" : "",
              ].join(" ")}
            >
              <span className="font-mono text-[12px] font-bold text-ink">
                {row.informatika.formasi} formasi
              </span>
              <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] text-ink-soft">
                {formatNumber(row.informatika.kebutuhan)} kebutuhan
                <ChevronDown
                  size={10}
                  aria-hidden="true"
                  className={
                    buka
                      ? "rotate-180 transition-transform"
                      : "transition-transform"
                  }
                />
              </span>
            </button>
          ) : (
            <span className="font-mono text-[11px] text-moss">—</span>
          )}
        </td>
        <td className="px-4 py-4 text-right">
          {bisaBuka ? (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onToggle();
              }}
              aria-expanded={buka}
              aria-controls={panelId}
              aria-label={`${buka ? "Tutup" : "Lihat"} formasi S-1 Informatika dan riwayat rilis BKN ${row.singkat}`}
              className="inline-grid h-8 w-8 place-items-center rounded-full border border-ink/15 bg-paper/70 text-ink-soft transition-colors hover:border-ink/40 hover:bg-lime-soft hover:text-ink"
            >
              <ChevronDown
                size={14}
                aria-hidden="true"
                className={
                  buka
                    ? "rotate-180 transition-transform"
                    : "transition-transform"
                }
              />
            </button>
          ) : null}
        </td>
      </tr>
      {buka ? (
        <tr id={panelId} className="border-b border-ink/10 bg-paper/45">
          <td colSpan={9} className="px-4 py-5">
            <DetailPanel row={row} formasi={formasi} />
          </td>
        </tr>
      ) : null}
    </>
  );
}

function TierMiniBadge({ jumlahJurusan }: { jumlahJurusan: number }) {
  const tier = tierJurusan(jumlahJurusan);
  if (!tier) return null;
  const label =
    tier === "lt10" ? "< 10 jurusan" : tier === "lt20" ? "< 20 jurusan" : "< 30 jurusan";
  return (
    <span
      className={[
        "inline-flex shrink-0 items-center rounded-full px-2 py-0.5 font-mono text-[9px] font-bold leading-none",
        tier === "lt10"
          ? "bg-lime text-ink"
          : "border border-ink/15 bg-white/70 text-ink-soft",
      ].join(" ")}
    >
      {label}
    </span>
  );
}

function DetailPanel({
  row,
  formasi,
}: {
  row: StatistikInstansiLengkap;
  formasi: FormasiInformatikaRingkas[];
}) {
  const adaFormasi = formasi.length > 0;
  const adaRiwayat = Boolean(row.riwayat && row.riwayat.length > 0);
  return (
    <div className="space-y-5">
      {adaFormasi ? <FormasiInstansiPanel row={row} formasi={formasi} /> : null}
      {!adaFormasi && adaRiwayat ? (
        <p className="flex items-start gap-2 text-[12px] leading-relaxed text-ink-soft">
          <Info size={14} className="mt-0.5 shrink-0 text-moss" aria-hidden="true" />
          <span>
            {row.singkat} tidak membuka formasi yang menerima S-1 INFORMATIKA di
            data CPNS 2026. Yang tersedia hanya riwayat rilis BKN instansi ini.
          </span>
        </p>
      ) : null}
      {adaRiwayat ? (
        <div className={adaFormasi ? "border-t border-ink/10 pt-4" : ""}>
          <RiwayatPanel row={row} />
        </div>
      ) : null}
    </div>
  );
}

const BATAS_FORMASI_PANEL = 6;

function FormasiInstansiPanel({
  row,
  formasi,
}: {
  row: StatistikInstansiLengkap;
  formasi: FormasiInformatikaRingkas[];
}) {
  const [tampilSemua, setTampilSemua] = useState(false);
  const tampil = tampilSemua ? formasi : formasi.slice(0, BATAS_FORMASI_PANEL);
  const sisa = formasi.length - tampil.length;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
          <GraduationCap size={13} aria-hidden="true" />
          Formasi S-1 Informatika · {row.singkat} · {formasi.length} formasi
        </p>
        <Link
          href="/s1-informatika/"
          className="group inline-flex items-center gap-1 rounded-full border border-ink/15 bg-cream px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink/35"
        >
          Buka halaman fokus
          <ArrowUpRight
            size={11}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
      <p className="mt-2 text-[12px] leading-relaxed text-ink-soft">
        Diurutkan dari estimasi rasio paling longgar. Formasi dengan pilihan
        jurusan lebih sedikit per kursi diperkirakan relatif lebih longgar.
      </p>

      <ul className="mt-3 grid gap-2">
        {tampil.map((item) => (
          <li key={item.id}>
            <Link
              href={`/formasi/${item.id}/`}
              className="group flex h-full flex-col gap-2.5 rounded-2xl border border-ink/10 bg-cream p-3.5 transition-colors hover:border-ink/35 hover:bg-white sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <span className="min-w-0">
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[13px] font-extrabold leading-snug tracking-[-0.01em] text-ink">
                    {item.nama_jabatan}
                  </span>
                  {item.hanya_s1_informatika ? (
                    <ExclusiveBadge className="px-2 py-0.5 text-[9px]" />
                  ) : null}
                </span>
                <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] leading-snug text-ink-soft">
                  <span
                    className={[
                      "inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em]",
                      item.jenis_formasi_slug === "umum"
                        ? "border-[#bdd8b3] bg-[#e7f2df] text-[#214c30]"
                        : "border-ink/15 bg-paper text-ink-soft",
                    ].join(" ")}
                  >
                    {item.jenis_formasi_label}
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1">
                    <MapPin size={11} className="shrink-0 text-moss" aria-hidden="true" />
                    <span className="line-clamp-1">{item.lokasi_ringkas}</span>
                  </span>
                </span>
              </span>

              <span className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 sm:justify-end">
                <span className="text-left sm:text-right">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.1em] text-moss">
                    Kuota · jurusan
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 font-mono text-[12px] font-bold text-ink">
                    {formatNumber(item.jumlah)} kursi
                    <span className="inline-flex items-center gap-1 font-normal text-ink-soft">
                      · {item.jumlah_jurusan} jurusan
                      <TierMiniBadge jumlahJurusan={item.jumlah_jurusan} />
                    </span>
                  </span>
                </span>
                <span className="text-left sm:text-right">
                  <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.1em] text-moss sm:justify-end">
                    Estimasi rasio
                    <span className="rounded bg-amber/20 px-1 py-px text-[8px] font-bold tracking-normal text-ink normal-case">
                      est.
                    </span>
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 sm:justify-end">
                    <span className="font-mono text-[12px] font-bold text-ink">
                      {item.estRasioBulat != null
                        ? `≈ ${formatRasio(item.estRasioBulat)}`
                        : "—"}
                    </span>
                    {item.estKategori && item.estKategoriLabel ? (
                      <span
                        className={[
                          "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-bold leading-none",
                          kategoriBadgeClass(item.estKategori),
                        ].join(" ")}
                      >
                        <span
                          className={`h-1 w-1 rounded-full ${kategoriDotClass(item.estKategori)}`}
                          aria-hidden="true"
                        />
                        {item.estKategoriLabel}
                      </span>
                    ) : null}
                  </span>
                </span>
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="hidden shrink-0 text-moss transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {sisa > 0 || tampilSemua ? (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-ink-soft">
            Menampilkan {tampil.length} dari {formasi.length} formasi S-1
            Informatika di {row.singkat}.
          </p>
          <button
            type="button"
            onClick={() => setTampilSemua((value) => !value)}
            aria-expanded={tampilSemua}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-ink/15 bg-cream px-3 text-[11px] font-bold text-ink transition-colors hover:border-ink/35"
          >
            {tampilSemua ? (
              <>
                <Star size={11} aria-hidden="true" />
                Ringkas lagi
              </>
            ) : (
              <>
                Tampilkan semua ({formasi.length})
                <ChevronDown size={12} aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      ) : null}

      <p className="mt-3 flex items-start gap-1.5 rounded-xl border border-ink/10 bg-cream/70 px-3 py-2 text-[11px] leading-relaxed text-ink-soft">
        <Info size={13} className="mt-0.5 shrink-0 text-moss" aria-hidden="true" />
        <span>
          <strong className="font-bold text-ink">Estimasi, bukan data BKN.</strong>{" "}
          Angka ≈ dihitung situs ini dari rasio submit resmi instansi (
          {formatRasio(bulat1(row.rasioSubmit))}) yang diskalakan dengan kepadatan
          pilihan jurusan tiap formasi. BKN belum merilis pelamar per formasi.
        </span>
      </p>
    </div>
  );
}

function RiwayatPanel({ row }: { row: StatistikInstansiLengkap }) {
  if (!row.riwayat || row.riwayat.length === 0) return null;
  const awal = row.riwayat[0];
  const akhir = row.riwayat[row.riwayat.length - 1];
  const naikPelamar = akhir.pelamar - awal.pelamar;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
          Riwayat rilis BKN · {row.singkat} · {row.riwayat.length} snapshot
        </p>
        <p className="font-mono text-[10px] font-semibold text-ink-soft">
          {formatNumber(awal.pelamar)} → {formatNumber(akhir.pelamar)} pelamar (+
          {formatNumber(naikPelamar)})
        </p>
      </div>
      <p className="mt-3 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-moss sm:hidden">
        Geser tabel ke samping untuk melihat semua kolom →
      </p>
      <div className="mt-1.5 overflow-x-auto sm:mt-3">
        <table className="w-full min-w-[540px] border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-ink/10 font-mono text-[8px] uppercase tracking-[0.1em] text-moss">
              <th scope="col" className="py-2 pr-3 font-bold">
                Tanggal rilis
              </th>
              <th scope="col" className="py-2 pr-3 text-right font-bold">
                Pelamar
              </th>
              <th scope="col" className="py-2 pr-3 text-right font-bold">
                Submit
              </th>
              <th scope="col" className="py-2 pr-3 text-right font-bold">
                % Submit
              </th>
              <th scope="col" className="py-2 text-right font-bold">
                Rasio submit
              </th>
            </tr>
          </thead>
          <tbody>
            {row.riwayat.map((snap) => {
              const rasio = hitungRasio(snap.submit, row.kebutuhan);
              return (
                <tr key={snap.tanggal} className="border-b border-ink/5 last:border-0">
                  <td className="py-2 pr-3 font-semibold text-ink-soft">
                    {new Intl.DateTimeFormat("id-ID", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "Asia/Jakarta",
                    }).format(new Date(snap.tanggal))}{" "}
                    WIB
                  </td>
                  <td className="py-2 pr-3 text-right font-mono font-bold text-ink">
                    {formatNumber(snap.pelamar)}
                  </td>
                  <td className="py-2 pr-3 text-right font-mono font-bold text-ink">
                    {formatNumber(snap.submit)}
                  </td>
                  <td className="py-2 pr-3 text-right font-mono text-ink-soft">
                    {formatDesimal(hitungPersen(snap.submit, snap.pelamar))}%
                  </td>
                  <td className="py-2 text-right font-mono font-bold text-ink">
                    {formatRasio(rasio)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-ink-soft">
        Kebutuhan {formatNumber(row.kebutuhan)} kursi dipakai tetap untuk semua
        tanggal. Angka pelamar dan submit berasal dari rilis resmi BKN di akun
        Instagram @bkngoidofficial; rasio dihitung situs ini.
      </p>
    </div>
  );
}
