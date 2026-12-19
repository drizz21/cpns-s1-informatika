"use client";

import { useDeferredValue, useId, useMemo, useState } from "react";
import { Info, RotateCcw, SearchX, Star } from "lucide-react";
import type { FormasiCardData } from "@/lib/types";
import {
  TIER_LIST,
  cocokTier,
  hitungTierStats,
  infoTier,
  type TierKode,
} from "@/lib/tier";
import { formatNumber } from "@/lib/format";
import { FormationCard } from "@/components/formation-card";
import {
  FilterSelect,
  Pagination,
  SearchField,
  type SelectOption,
} from "@/components/explorer-ui";

const PAGE_SIZE = 9;
const DEFAULT_SORT = "kebutuhan";
const DEFAULT_TIER: TierKode = "lt10";

type SortKey = "kebutuhan" | "jurusan-asc" | "jabatan" | "instansi";

const SORT_OPTIONS: SelectOption[] = [
  { value: "kebutuhan", label: "Kebutuhan terbanyak" },
  { value: "jurusan-asc", label: "Jurusan paling sedikit" },
  { value: "jabatan", label: "Nama jabatan A–Z" },
  { value: "instansi", label: "Instansi A–Z" },
];

function scrollKeDaftarFokus() {
  const target = document.getElementById("daftar-fokus");
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}

export function FokusExplorer({
  formations,
}: {
  formations: FormasiCardData[];
}) {
  const searchId = useId();
  const instansiId = useId();
  const jenisId = useId();
  const sortId = useId();

  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const [tier, setTier] = useState<TierKode>(DEFAULT_TIER);
  const [instansi, setInstansi] = useState("all");
  const [jenis, setJenis] = useState("all");
  const [hanyaEksklusif, setHanyaEksklusif] = useState(false);
  const [sort, setSort] = useState<SortKey>(DEFAULT_SORT);
  const [page, setPage] = useState(1);

  const tierStats = useMemo(() => hitungTierStats(formations), [formations]);
  const tierByKode = useMemo(
    () => Object.fromEntries(tierStats.map((row) => [row.kode, row])),
    [tierStats],
  );
  const activeTier = infoTier(tier);
  const activeTierStat = tierByKode[tier];

  const indexed = useMemo(
    () =>
      formations.map((item) => ({
        item,
        haystack: [
          item.nama_jabatan,
          item.instansi,
          item.instansi_singkat,
          item.lokasi_ringkas,
          item.jabatan_kode,
          item.jenis_formasi_label,
          item.group_pendidikan,
          ...(item.pendidikan ?? []),
        ]
          .join(" ")
          .toLowerCase(),
      })),
    [formations],
  );

  // Opsi filter mengikuti tier aktif agar jumlah di label selalu cocok dengan daftar.
  const { instansiOptions, jenisOptions, totalEksklusifTier } = useMemo(() => {
    const instansiMap = new Map<string, number>();
    const jenisMap = new Map<string, { label: string; count: number }>();
    let eksklusif = 0;
    let totalTier = 0;

    for (const item of formations) {
      if (!cocokTier(item.jumlah_jurusan, tier)) continue;
      totalTier += 1;
      instansiMap.set(item.instansi, (instansiMap.get(item.instansi) ?? 0) + 1);
      const current = jenisMap.get(item.jenis_formasi);
      if (current) current.count += 1;
      else {
        jenisMap.set(item.jenis_formasi, {
          label: item.jenis_formasi_label,
          count: 1,
        });
      }
      if (item.hanya_s1_informatika) eksklusif += 1;
    }

    return {
      totalEksklusifTier: eksklusif,
      instansiOptions: [
        { value: "all", label: `Semua instansi (${totalTier})` },
        ...[...instansiMap.entries()]
          .sort((a, b) => a[0].localeCompare(b[0], "id"))
          .map(([name, count]) => ({
            value: name,
            label: `${name} (${count})`,
          })),
      ] satisfies SelectOption[],
      jenisOptions: [
        { value: "all", label: "Semua jenis formasi" },
        ...[...jenisMap.entries()]
          .sort(
            (a, b) =>
              b[1].count - a[1].count ||
              a[1].label.localeCompare(b[1].label, "id"),
          )
          .map(([value, meta]) => ({
            value,
            label: `${meta.label} (${meta.count})`,
          })),
      ] satisfies SelectOption[],
    };
  }, [formations, tier]);

  const terms = useMemo(
    () =>
      deferredQuery
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean),
    [deferredQuery],
  );

  const filtered = useMemo(() => {
    const rows = indexed
      .filter(({ item, haystack }) => {
        if (!cocokTier(item.jumlah_jurusan, tier)) return false;
        if (instansi !== "all" && item.instansi !== instansi) return false;
        if (jenis !== "all" && item.jenis_formasi !== jenis) return false;
        if (hanyaEksklusif && !item.hanya_s1_informatika) return false;
        return terms.every((term) => haystack.includes(term));
      })
      .map(({ item }) => item);

    return rows.sort((a, b) => {
      switch (sort) {
        case "jurusan-asc":
          return (
            a.jumlah_jurusan - b.jumlah_jurusan ||
            b.jumlah - a.jumlah ||
            a.instansi.localeCompare(b.instansi, "id") ||
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id")
          );
        case "kebutuhan":
          return (
            b.jumlah - a.jumlah ||
            a.jumlah_jurusan - b.jumlah_jurusan ||
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id")
          );
        case "jabatan":
          return (
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id") ||
            a.jumlah_jurusan - b.jumlah_jurusan ||
            b.jumlah - a.jumlah
          );
        case "instansi":
          return (
            a.instansi.localeCompare(b.instansi, "id") ||
            a.jumlah_jurusan - b.jumlah_jurusan ||
            b.jumlah - a.jumlah
          );
        default:
          return 0;
      }
    });
  }, [indexed, tier, instansi, jenis, hanyaEksklusif, sort, terms]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const filterCount =
    (query.trim() ? 1 : 0) +
    (tier !== DEFAULT_TIER ? 1 : 0) +
    (instansi !== "all" ? 1 : 0) +
    (jenis !== "all" ? 1 : 0) +
    (hanyaEksklusif ? 1 : 0);

  const updateQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const updateTier = (next: TierKode) => {
    setTier(next);
    setPage(1);
    if (
      instansi !== "all" &&
      !formations.some(
        (item) => cocokTier(item.jumlah_jurusan, next) && item.instansi === instansi,
      )
    ) {
      setInstansi("all");
    }
    if (
      jenis !== "all" &&
      !formations.some(
        (item) =>
          cocokTier(item.jumlah_jurusan, next) && item.jenis_formasi === jenis,
      )
    ) {
      setJenis("all");
    }
  };
  const updateInstansi = (value: string) => {
    setInstansi(value);
    setPage(1);
  };
  const updateJenis = (value: string) => {
    setJenis(value);
    setPage(1);
  };
  const updateSort = (value: string) => {
    setSort(value as SortKey);
    setPage(1);
  };
  const updateEksklusif = (value: boolean) => {
    setHanyaEksklusif(value);
    setPage(1);
  };

  const resetFilters = () => {
    setQuery("");
    setTier(DEFAULT_TIER);
    setInstansi("all");
    setJenis("all");
    setHanyaEksklusif(false);
    setSort(DEFAULT_SORT);
    setPage(1);
  };

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    setPage(clamped);
    window.requestAnimationFrame(scrollKeDaftarFokus);
  };

  const startNumber = filtered.length === 0 ? 0 : startIndex + 1;
  const endNumber = Math.min(filtered.length, startIndex + PAGE_SIZE);

  return (
    <div>
      <div className="rounded-[24px] border border-ink/10 bg-cream/75 p-4 shadow-card backdrop-blur-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,0.9fr)]">
          <SearchField
            id={searchId}
            label={`Cari di tier ${activeTier.labelPendek}`}
            value={query}
            onChange={updateQuery}
            placeholder="Jabatan, instansi, jurusan..."
          />
          <FilterSelect
            id={jenisId}
            label={`Jenis formasi · tier ${activeTier.labelPendek}`}
            value={jenis}
            onChange={updateJenis}
            options={jenisOptions}
          />
          <FilterSelect
            id={instansiId}
            label={`Instansi · tier ${activeTier.labelPendek}`}
            value={instansi}
            onChange={updateInstansi}
            options={instansiOptions}
          />
          <FilterSelect
            id={sortId}
            label="Urutkan"
            value={sort}
            onChange={updateSort}
            options={SORT_OPTIONS}
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Tier jumlah pilihan jurusan"
          >
            {TIER_LIST.map((info) => {
              const active = tier === info.kode;
              const jumlah = tierByKode[info.kode]?.formasi ?? 0;
              return (
                <button
                  key={info.kode}
                  type="button"
                  onClick={() => updateTier(info.kode)}
                  aria-pressed={active}
                  title={`${info.label} — ${info.rentang}, ${formatNumber(jumlah)} formasi`}
                  className={[
                    "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition-colors",
                    active
                      ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                      : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
                  ].join(" ")}
                >
                  {info.label}
                  <span
                    className={[
                      "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                      active ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                    ].join(" ")}
                  >
                    {formatNumber(jumlah)}
                  </span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => updateEksklusif(!hanyaEksklusif)}
              aria-pressed={hanyaEksklusif}
              className={[
                "inline-flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-bold transition-colors",
                hanyaEksklusif
                  ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                  : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
              ].join(" ")}
            >
              <Star
                size={12}
                strokeWidth={2.4}
                fill="currentColor"
                aria-hidden="true"
              />
              Hanya S-1 Informatika
              <span
                className={[
                  "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                  hanyaEksklusif ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                ].join(" ")}
              >
                {formatNumber(totalEksklusifTier)}
              </span>
            </button>
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-moss">
            Semua formasi di sini mencantumkan S-1 INFORMATIKA
          </p>
        </div>

        {activeTierStat ? (
          <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-paper/60 px-3.5 py-3 text-[12px] leading-relaxed text-ink-soft">
            <Info
              size={14}
              className="mt-0.5 shrink-0 text-moss"
              aria-hidden="true"
            />
            <p>
              <strong className="font-bold text-ink">
                Tier {activeTier.label} ({activeTier.rentang})
              </strong>{" "}
              berisi {formatNumber(activeTierStat.formasi)} formasi ·{" "}
              {formatNumber(activeTierStat.kebutuhan)} kebutuhan ·{" "}
              {activeTierStat.instansi} instansi. Urutan default: kebutuhan
              terbanyak. Tier lebih kecil = pilihan jurusan lebih sedikit.
            </p>
          </div>
        ) : null}
      </div>

      {hanyaEksklusif ? (
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-ink/10 bg-lime-soft/70 px-4 py-4 text-[13px] leading-relaxed text-ink">
          <Star
            size={16}
            strokeWidth={2.2}
            fill="currentColor"
            aria-hidden="true"
            className="mt-0.5 shrink-0"
          />
          <p>
            <strong className="font-extrabold">
              {totalEksklusifTier === 1
                ? "Satu formasi paling eksklusif."
                : `${totalEksklusifTier} formasi paling eksklusif.`}
            </strong>{" "}
            Daftar kualifikasi pendidikannya hanya berisi S-1 INFORMATIKA, tanpa
            jurusan lain. Semuanya otomatis termasuk tier &lt; 10 jurusan.
          </p>
        </div>
      ) : null}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-ink-soft" aria-live="polite">
          Menampilkan{" "}
          <span className="font-bold text-ink">
            {startNumber}–{endNumber}
          </span>{" "}
          dari{" "}
          <span className="font-bold text-ink">
            {formatNumber(filtered.length)}
          </span>{" "}
          formasi
          {filterCount > 0 ? " yang cocok" : ""} · tier{" "}
          {activeTier.labelPendek}
          {hanyaEksklusif ? " · hanya S-1 Informatika" : ""}
        </p>
        {filterCount > 0 ? (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink/15 bg-cream/70 px-3.5 text-xs font-bold text-ink transition-colors hover:border-ink/35 hover:bg-cream"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset {filterCount} filter
          </button>
        ) : null}
      </div>

      {pageItems.length > 0 ? (
        <>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {pageItems.map((item) => (
              <FormationCard key={item.id} formasi={item} variant="fokus" />
            ))}
          </div>
          <Pagination
            page={safePage}
            totalPages={totalPages}
            onPageChange={goToPage}
          />
        </>
      ) : (
        <div className="mt-5 rounded-[24px] border border-dashed border-ink/20 bg-cream/60 px-6 py-16 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-paper text-ink-soft">
            <SearchX size={20} aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-ink">
            Belum ada formasi yang cocok di tier {activeTier.labelPendek}
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            Coba hapus filter instansi atau jenis formasi, matikan tombol
            eksklusif, atau pindah ke tier yang lebih luas (&lt; 20 atau &lt; 30
            jurusan).
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-full bg-ink px-5 text-xs font-bold text-cream transition-colors hover:bg-forest-light"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Reset semua filter
          </button>
        </div>
      )}
    </div>
  );
}
