"use client";

import Link from "next/link";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { ArrowUpRight, RotateCcw, SearchX } from "lucide-react";
import type { FormasiCardData } from "@/lib/types";
import { cocokTier } from "@/lib/tier";
import { formatNumber } from "@/lib/format";
import { FormationCard } from "@/components/formation-card";
import {
  FilterSelect,
  Pagination,
  SearchField,
  type SelectOption,
} from "@/components/explorer-ui";

const PAGE_SIZE = 12;

type Kategori = "semua" | "lt30" | "lt20" | "lt10" | "eksklusif";
type SortKey = "kebutuhan" | "jurusan-asc" | "jurusan-desc" | "jabatan" | "instansi";

const SORT_OPTIONS: SelectOption[] = [
  { value: "kebutuhan", label: "Kebutuhan terbanyak" },
  { value: "jurusan-asc", label: "Jurusan paling sedikit" },
  { value: "jurusan-desc", label: "Jurusan paling banyak" },
  { value: "jabatan", label: "Nama jabatan A–Z" },
  { value: "instansi", label: "Instansi A–Z" },
];

function scrollKeJelajah() {
  const target = document.getElementById("jelajah");
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
}

export function FormationExplorer({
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
  const [instansi, setInstansi] = useState("all");
  const [jenis, setJenis] = useState("all");
  const [kategori, setKategori] = useState<Kategori>("semua");
  const [sort, setSort] = useState<SortKey>("kebutuhan");
  const [page, setPage] = useState(1);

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

  const { instansiOptions, jenisOptions, counts } = useMemo(() => {
    const instansiMap = new Map<string, number>();
    const jenisMap = new Map<string, { label: string; count: number }>();
    let lt30 = 0;
    let lt20 = 0;
    let lt10 = 0;
    let eksklusif = 0;

    for (const item of formations) {
      instansiMap.set(item.instansi, (instansiMap.get(item.instansi) ?? 0) + 1);
      const current = jenisMap.get(item.jenis_formasi);
      if (current) current.count += 1;
      else {
        jenisMap.set(item.jenis_formasi, {
          label: item.jenis_formasi_label,
          count: 1,
        });
      }
      if (cocokTier(item.jumlah_jurusan, "lt30")) lt30 += 1;
      if (cocokTier(item.jumlah_jurusan, "lt20")) lt20 += 1;
      if (cocokTier(item.jumlah_jurusan, "lt10")) lt10 += 1;
      if (item.hanya_s1_informatika) eksklusif += 1;
    }

    return {
      counts: { semua: formations.length, lt30, lt20, lt10, eksklusif },
      instansiOptions: [
        { value: "all", label: `Semua instansi (${formations.length})` },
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
  }, [formations]);

  const kategoriOptions: Array<{
    value: Kategori;
    label: string;
    count: number;
  }> = [
    { value: "semua", label: "Semua formasi", count: counts.semua },
    { value: "lt30", label: "< 30 jurusan", count: counts.lt30 },
    { value: "lt20", label: "< 20 jurusan", count: counts.lt20 },
    { value: "lt10", label: "Fokus < 10 jurusan", count: counts.lt10 },
    {
      value: "eksklusif",
      label: "Hanya S-1 Informatika",
      count: counts.eksklusif,
    },
  ];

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
        if (instansi !== "all" && item.instansi !== instansi) return false;
        if (jenis !== "all" && item.jenis_formasi !== jenis) return false;
        if (kategori !== "semua" && kategori !== "eksklusif") {
          if (!cocokTier(item.jumlah_jurusan, kategori)) return false;
        }
        if (kategori === "eksklusif" && !item.hanya_s1_informatika) return false;
        return terms.every((term) => haystack.includes(term));
      })
      .map(({ item }) => item);

    return rows.sort((a, b) => {
      switch (sort) {
        case "kebutuhan":
          return (
            b.jumlah - a.jumlah ||
            a.jumlah_jurusan - b.jumlah_jurusan ||
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id")
          );
        case "jurusan-asc":
          return (
            a.jumlah_jurusan - b.jumlah_jurusan ||
            b.jumlah - a.jumlah ||
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id")
          );
        case "jurusan-desc":
          return (
            b.jumlah_jurusan - a.jumlah_jurusan ||
            b.jumlah - a.jumlah ||
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id")
          );
        case "jabatan":
          return (
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id") ||
            b.jumlah - a.jumlah
          );
        case "instansi":
          return (
            a.instansi.localeCompare(b.instansi, "id") ||
            b.jumlah - a.jumlah ||
            a.nama_jabatan.localeCompare(b.nama_jabatan, "id")
          );
        default:
          return 0;
      }
    });
  }, [indexed, instansi, jenis, kategori, sort, terms]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const filterCount =
    (query.trim() ? 1 : 0) +
    (instansi !== "all" ? 1 : 0) +
    (jenis !== "all" ? 1 : 0) +
    (kategori !== "semua" ? 1 : 0);

  const updateQuery = (value: string) => {
    setQuery(value);
    setPage(1);
  };
  const updateInstansi = (value: string) => {
    setInstansi(value);
    setPage(1);
  };
  const updateJenis = (value: string) => {
    setJenis(value);
    setPage(1);
  };
  const updateKategori = (value: Kategori) => {
    setKategori(value);
    setPage(1);
  };
  const updateSort = (value: string) => {
    setSort(value as SortKey);
    setPage(1);
  };

  const resetFilters = () => {
    setQuery("");
    setInstansi("all");
    setJenis("all");
    setKategori("semua");
    setPage(1);
  };

  const goToPage = (next: number) => {
    const clamped = Math.min(Math.max(1, next), totalPages);
    setPage(clamped);
    window.requestAnimationFrame(scrollKeJelajah);
  };

  const startNumber = filtered.length === 0 ? 0 : startIndex + 1;
  const endNumber = Math.min(filtered.length, startIndex + PAGE_SIZE);

  return (
    <div>
      <div className="rounded-[24px] border border-ink/10 bg-cream/75 p-4 shadow-card backdrop-blur-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1.25fr)_minmax(0,0.85fr)_minmax(0,0.9fr)]">
          <SearchField
            id={searchId}
            label="Cari formasi"
            value={query}
            onChange={updateQuery}
            placeholder="Jabatan, instansi, lokasi, kode..."
          />
          <FilterSelect
            id={instansiId}
            label="Instansi"
            value={instansi}
            onChange={updateInstansi}
            options={instansiOptions}
          />
          <FilterSelect
            id={jenisId}
            label="Jenis formasi"
            value={jenis}
            onChange={updateJenis}
            options={jenisOptions}
          />
          <FilterSelect
            id={sortId}
            label="Urutkan"
            value={sort}
            onChange={updateSort}
            options={SORT_OPTIONS}
          />
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-ink/10 pt-4 xl:flex-row xl:items-center xl:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Kategori formasi"
          >
            {kategoriOptions.map((option) => {
              const active = kategori === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateKategori(option.value)}
                  aria-pressed={active}
                  className={[
                    "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-xs font-bold transition-colors",
                    active
                      ? "border-ink bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                      : "border-ink/15 bg-white/65 text-ink-soft hover:border-ink/30 hover:bg-white hover:text-ink",
                  ].join(" ")}
                >
                  {option.label}
                  <span
                    className={[
                      "rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none",
                      active ? "bg-lime text-ink" : "bg-paper text-ink-soft",
                    ].join(" ")}
                  >
                    {formatNumber(option.count)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-moss">
            Klik kartu untuk membuka detail lengkap
          </p>
        </div>
      </div>

      {kategori !== "semua" ? (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-ink/10 bg-lime-soft/70 px-4 py-3.5 text-[13px] leading-relaxed text-ink sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p>
            {kategori === "lt30" ? (
              <>
                Kamu sedang melihat{" "}
                <strong className="font-extrabold">
                  {formatNumber(counts.lt30)} formasi dengan &lt; 30 pilihan
                  jurusan
                </strong>{" "}
                (1–29 jurusan). Halaman fokus punya penyaring tier &lt; 10,{" "}
                &lt; 20, dan &lt; 30 plus daftar jurusan di tiap kartu.
              </>
            ) : kategori === "lt20" ? (
              <>
                Kamu sedang melihat{" "}
                <strong className="font-extrabold">
                  {formatNumber(counts.lt20)} formasi dengan &lt; 20 pilihan
                  jurusan
                </strong>{" "}
                (1–19 jurusan). Halaman fokus punya penyaring tier dan daftar
                jurusan di tiap kartu.
              </>
            ) : kategori === "lt10" ? (
              <>
                Kamu sedang melihat{" "}
                <strong className="font-extrabold">
                  {formatNumber(counts.lt10)} formasi fokus dengan &lt; 10
                  jurusan
                </strong>
                . Halaman khusus punya tampilan penyaringan tier dan daftar
                jurusan di tiap kartu.
              </>
            ) : (
              <>
                Kamu sedang melihat{" "}
                <strong className="font-extrabold">
                  {formatNumber(counts.eksklusif)} formasi yang hanya menerima
                  S-1 Informatika
                </strong>
                . Semuanya juga masuk tier &lt; 10 jurusan.
              </>
            )}
          </p>
          <Link
            href="/s1-informatika/"
            className="group inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-ink px-3.5 py-2 text-xs font-bold text-cream transition-colors hover:bg-forest-light sm:self-auto"
          >
            Buka halaman fokus
            <ArrowUpRight
              size={13}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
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
          {filterCount > 0 ? " yang cocok" : ""}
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
              <FormationCard key={item.id} formasi={item} />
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
            Belum ada formasi yang cocok
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
            Coba hapus salah satu filter, gunakan kata kunci yang lebih umum,
            atau kembali ke semua formasi S-1 Informatika.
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
