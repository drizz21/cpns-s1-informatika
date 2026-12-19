"use client";

import { useId, useMemo, useState } from "react";
import {
  ArrowRightLeft,
  Calculator,
  CircleAlert,
  Info,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import type { StatistikInstansiTerhitung, StatistikKategori } from "@/lib/types";
import type { StatistikNasional } from "@/lib/rasio";
import { bulat1, kategoriKeketatan } from "@/lib/rasio";
import {
  formatDesimal,
  formatNumber,
  formatPersen,
  formatRasio,
  kategoriBadgeClass,
  kategoriDotClass,
} from "@/lib/format";

type Mode = "instansi" | "manual";

function parseAngka(value: string): number | null {
  const bersih = value.replace(/[^\d]/g, "");
  if (bersih === "") return null;
  const angka = Number(bersih);
  return Number.isFinite(angka) ? angka : null;
}

function formatInput(value: string): string {
  const angka = parseAngka(value);
  if (angka == null) return "";
  return formatNumber(angka);
}

export function RasioKalkulator({
  instansi,
  ambang,
  nasional,
  snapshotLabel,
}: {
  instansi: StatistikInstansiTerhitung[];
  ambang: StatistikKategori[];
  nasional: StatistikNasional;
  snapshotLabel: string;
}) {
  const instansiId = useId();
  const pelamarId = useId();
  const submitId = useId();
  const kebutuhanId = useId();

  const [mode, setMode] = useState<Mode>("manual");
  const [pilihan, setPilihan] = useState("");
  const [pelamar, setPelamar] = useState("");
  const [submit, setSubmit] = useState("");
  const [kebutuhan, setKebutuhan] = useState("");

  const terpilih = useMemo(
    () => instansi.find((row) => row.singkat === pilihan) ?? null,
    [instansi, pilihan],
  );

  const isiDariInstansi = (singkat: string) => {
    setPilihan(singkat);
    const row = instansi.find((item) => item.singkat === singkat);
    if (!row) return;
    setMode("instansi");
    setPelamar(formatNumber(row.pelamar));
    setSubmit(formatNumber(row.submit));
    setKebutuhan(formatNumber(row.kebutuhan));
  };

  const reset = () => {
    setMode("manual");
    setPilihan("");
    setPelamar("");
    setSubmit("");
    setKebutuhan("");
  };

  const nilaiPelamar = parseAngka(pelamar);
  const nilaiSubmit = parseAngka(submit);
  const nilaiKebutuhan = parseAngka(kebutuhan);

  const hasil = useMemo(() => {
    if (nilaiKebutuhan == null || nilaiKebutuhan <= 0) return null;
    if (nilaiPelamar == null && nilaiSubmit == null) return null;

    const k = nilaiKebutuhan;
    const p = nilaiPelamar;
    const s = nilaiSubmit;
    const rasioPelamar = p != null ? p / k : null;
    const rasioSubmit = s != null ? s / k : null;
    const persenSubmit = p != null && p > 0 && s != null ? (s / p) * 100 : null;
    const kategori =
      rasioSubmit != null ? kategoriKeketatan(rasioSubmit, ambang) : null;

    return {
      pelamar: p,
      submit: s,
      kebutuhan: k,
      rasioPelamar,
      rasioSubmit,
      persenSubmit,
      kategori,
      submitMelebihiPelamar: p != null && s != null && s > p,
      pelamarMelebihiKebutuhan: p != null && p > k,
      belumSubmit: p != null && s != null ? Math.max(0, p - s) : null,
    };
  }, [nilaiPelamar, nilaiSubmit, nilaiKebutuhan, ambang]);

  const ambangAktif = hasil ? hasil.kategori : null;
  const rasioUtama = hasil
    ? (hasil.rasioSubmit ?? hasil.rasioPelamar)
    : null;
  const maxSkala = 50;

  return (
    <section
      id="kalkulator"
      className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Kalkulator keketatan
            </p>
            <h2 className="mt-3 max-w-[40rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Hitung rasio{" "}
              <span className="font-display font-normal italic text-ink-soft">
                formasi pilihanmu sendiri.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Isi angka dari formasi atau instansi yang kamu incar. Kalkulator
            menghitung rasio pelamar, rasio submit, dan kategori keketatan
            secara langsung.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-6">
          {/* Panel input */}
          <div className="rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                  <Calculator size={17} className="text-moss" aria-hidden="true" />
                  Masukkan angka
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                  Semua hitungan berjalan di browser, tidak ada data yang
                  dikirim ke mana pun.
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-ink/15 bg-paper/70 px-3.5 text-xs font-bold text-ink transition-colors hover:border-ink/35 hover:bg-paper"
              >
                <RotateCcw size={13} aria-hidden="true" />
                Reset
              </button>
            </div>

            <div
              className="mt-5 grid grid-cols-2 gap-2 rounded-2xl border border-ink/10 bg-paper/60 p-1.5"
              role="group"
              aria-label="Sumber angka"
            >
              <button
                type="button"
                onClick={() => setMode("manual")}
                aria-pressed={mode === "manual"}
                className={[
                  "inline-flex h-10 items-center justify-center gap-2 rounded-xl text-xs font-bold transition-colors",
                  mode === "manual"
                    ? "bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                    : "text-ink-soft hover:bg-cream hover:text-ink",
                ].join(" ")}
              >
                Input manual
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("instansi");
                  if (!pilihan) isiDariInstansi(instansi[0]?.singkat ?? "");
                }}
                aria-pressed={mode === "instansi"}
                className={[
                  "inline-flex h-10 items-center justify-center gap-2 rounded-xl text-xs font-bold transition-colors",
                  mode === "instansi"
                    ? "bg-ink text-cream shadow-[0_8px_18px_-12px_rgba(16,42,34,0.9)]"
                    : "text-ink-soft hover:bg-cream hover:text-ink",
                ].join(" ")}
              >
                <ArrowRightLeft size={13} aria-hidden="true" />
                Prefill instansi
              </button>
            </div>

            {mode === "instansi" ? (
              <label htmlFor={instansiId} className="mt-4 block">
                <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                  Instansi · data resmi {snapshotLabel}
                </span>
                <span className="relative block">
                  <select
                    id={instansiId}
                    value={pilihan}
                    onChange={(event) => isiDariInstansi(event.target.value)}
                    className="h-12 w-full appearance-none truncate rounded-xl border border-ink/15 bg-white/85 pl-3.5 pr-10 text-[13px] font-semibold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors hover:border-ink/30 focus:border-ink focus:outline-none"
                  >
                    {instansi.map((row) => (
                      <option key={row.singkat} value={row.singkat}>
                        {row.singkat} — {formatNumber(row.pelamar)} pelamar ·{" "}
                        {formatNumber(row.kebutuhan)} kursi
                      </option>
                    ))}
                  </select>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
                  >
                    ▾
                  </span>
                </span>
                <span className="mt-2 block text-[11px] leading-relaxed text-ink-soft">
                  {terpilih
                    ? `${terpilih.nama} — rasio submit ${formatRasio(terpilih.rasioSubmit)} (${terpilih.kategoriLabel}).`
                    : "Pilih instansi untuk mengisi otomatis ketiga kolom."}
                </span>
              </label>
            ) : (
              <p className="mt-4 flex items-start gap-2 rounded-2xl border border-ink/10 bg-paper/60 px-4 py-3 text-[11px] leading-relaxed text-ink-soft">
                <Info
                  size={14}
                  className="mt-0.5 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <span>
                  BKN belum merilis jumlah pelamar per formasi. Isi kolom di
                  bawah dengan angka yang kamu ketahui — misalnya jumlah
                  pendaftar yang tampil di halaman formasi SSCASN atau
                  pengumuman instansi.
                </span>
              </p>
            )}

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <label htmlFor={pelamarId} className="block">
                <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                  Jumlah pelamar
                </span>
                <input
                  id={pelamarId}
                  inputMode="numeric"
                  autoComplete="off"
                  value={pelamar}
                  onChange={(event) => setPelamar(formatInput(event.target.value))}
                  placeholder="0"
                  className="h-12 w-full rounded-xl border border-ink/15 bg-white/85 px-3.5 font-mono text-[15px] font-bold text-ink placeholder:font-normal placeholder:text-moss/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors hover:border-ink/30 focus:border-ink focus:outline-none"
                />
              </label>
              <label htmlFor={submitId} className="block">
                <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                  Sudah submit
                </span>
                <input
                  id={submitId}
                  inputMode="numeric"
                  autoComplete="off"
                  value={submit}
                  onChange={(event) => setSubmit(formatInput(event.target.value))}
                  placeholder="0"
                  className="h-12 w-full rounded-xl border border-ink/15 bg-white/85 px-3.5 font-mono text-[15px] font-bold text-ink placeholder:font-normal placeholder:text-moss/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors hover:border-ink/30 focus:border-ink focus:outline-none"
                />
              </label>
              <label htmlFor={kebutuhanId} className="block sm:col-span-2">
                <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                  Kebutuhan (kursi formasi)
                </span>
                <input
                  id={kebutuhanId}
                  inputMode="numeric"
                  autoComplete="off"
                  value={kebutuhan}
                  onChange={(event) =>
                    setKebutuhan(formatInput(event.target.value))
                  }
                  placeholder="0"
                  className="h-12 w-full rounded-xl border border-ink/15 bg-white/85 px-3.5 font-mono text-[15px] font-bold text-ink placeholder:font-normal placeholder:text-moss/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors hover:border-ink/30 focus:border-ink focus:outline-none"
                />
              </label>
            </div>

            <p className="mt-4 text-[11px] leading-relaxed text-ink-soft">
              Kolom submit boleh dikosongkan bila kamu hanya tahu jumlah
              pelamar. Rasio dihitung dengan pembulatan 1 desimal seperti di
              tabel.
            </p>

            <div className="mt-5 rounded-2xl border border-ink/10 bg-paper/60 p-4">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                Ambang kategori (klasifikasi situs ini)
              </p>
              <ul className="mt-3 space-y-2">
                {ambang.map((item) => {
                  const aktif = ambangAktif?.kode === item.kode;
                  return (
                    <li
                      key={item.kode}
                      className={[
                        "flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-[11px] font-semibold transition-colors",
                        aktif
                          ? "bg-ink text-cream"
                          : "bg-cream/70 text-ink-soft",
                      ].join(" ")}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${kategoriDotClass(item.kode)}`}
                          aria-hidden="true"
                        />
                        {item.label}
                      </span>
                      <span
                        className={[
                          "font-mono text-[10px]",
                          aktif ? "text-lime" : "text-ink-soft",
                        ].join(" ")}
                      >
                        {item.max == null
                          ? `≥ ${formatDesimal(item.min)}`
                          : item.min === 0
                            ? `0 – ${formatDesimal(item.max)}`
                            : `${formatDesimal(item.min)} – ${formatDesimal(item.max)}`}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-[10px] leading-relaxed text-ink-soft">
                Dihitung dari rasio submit (submit ÷ kebutuhan) yang sudah
                dibulatkan 1 desimal.
              </p>
            </div>
          </div>

          {/* Panel hasil */}
          <div className="relative flex flex-col overflow-hidden rounded-[28px] border border-ink/10 bg-ink p-5 text-cream shadow-[0_36px_70px_-42px_rgba(16,42,34,0.85)] sm:p-7">
            <div
              aria-hidden="true"
              className="bg-dotgrid-light pointer-events-none absolute inset-0 opacity-20"
            />
            <div className="relative flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cream/50">
                  Hasil perhitungan
                </span>
                <h3 className="mt-2 text-[15px] font-extrabold tracking-[-0.02em] text-cream">
                  Tingkat keketatan
                </h3>
              </div>
              {hasil?.kategori ? (
                <span
                  className={[
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em]",
                    kategoriBadgeClass(hasil.kategori.kode),
                  ].join(" ")}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${kategoriDotClass(hasil.kategori.kode)}`}
                    aria-hidden="true"
                  />
                  {hasil.kategori.label}
                </span>
              ) : hasil ? (
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cream/20 bg-cream/[0.06] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.08em] text-cream/70">
                  Tanpa submit
                </span>
              ) : (
                <span className="rounded-full border border-cream/15 bg-cream/[0.06] px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-cream/50">
                  Menunggu angka
                </span>
              )}
            </div>

            {hasil ? (
              <>
                <div className="relative mt-6 flex flex-wrap items-end gap-x-6 gap-y-3">
                  <div>
                    <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                      {hasil.rasioSubmit != null
                        ? "Rasio submit"
                        : "Rasio pelamar"}
                    </p>
                    <p className="mt-2 font-display text-[4.6rem] leading-[0.76] tracking-[-0.03em] text-lime sm:text-[5.2rem]">
                      {formatRasio(bulat1(rasioUtama ?? 0)).replace(" : 1", "")}
                      <span className="ml-2 text-[1.4rem] tracking-normal text-cream/70">
                        : 1
                      </span>
                    </p>
                  </div>
                  {hasil.rasioSubmit != null && hasil.rasioPelamar != null ? (
                    <div className="pb-1.5">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-cream/45">
                        Rasio pelamar
                      </p>
                      <p className="mt-2 font-display text-[2.4rem] leading-[0.8] tracking-[-0.02em] text-cream">
                        {formatRasio(hasil.rasioPelamar)}
                      </p>
                    </div>
                  ) : null}
                </div>

                {hasil.rasioSubmit != null ? (
                  <div className="relative mt-6">
                    <div
                      className="relative h-3 w-full overflow-hidden rounded-full bg-cream/10"
                      role="img"
                      aria-label={`Rasio submit ${formatRasio(hasil.rasioSubmit)}, kategori ${hasil.kategori?.label ?? "-"}`}
                    >
                      <span
                        className={[
                          "block h-full rounded-full transition-all duration-500",
                          hasil.kategori?.kode === "longgar"
                            ? "bg-[#6fbb82]"
                            : hasil.kategori?.kode === "moderat"
                              ? "bg-[#6aaed4]"
                              : hasil.kategori?.kode === "ketat"
                                ? "bg-[#e7a33e]"
                                : "bg-[#e8734a]",
                        ].join(" ")}
                        style={{
                          width: `${Math.max(2, Math.min(100, (bulat1(hasil.rasioSubmit) / maxSkala) * 100))}%`,
                        }}
                      />
                    </div>
                    <div className="mt-2 flex justify-between font-mono text-[9px] font-semibold text-cream/35">
                      <span>0</span>
                      <span>5</span>
                      <span>15</span>
                      <span>30</span>
                      <span>50+</span>
                    </div>
                    <p className="mt-2 text-[10px] leading-relaxed text-cream/40">
                      Skala batang 0–50 pendaftar tuntas per kursi. Batang penuh
                      berarti 50 atau lebih.
                    </p>
                  </div>
                ) : (
                  <p className="relative mt-5 flex items-start gap-2.5 rounded-2xl border border-cream/10 bg-cream/[0.04] px-4 py-3 text-[11px] leading-relaxed text-cream/55">
                    <Info
                      size={14}
                      className="mt-0.5 shrink-0 text-lime"
                      aria-hidden="true"
                    />
                    <span>
                      Kolom submit masih kosong. Isi jumlah pendaftar yang sudah
                      submit untuk melihat rasio submit dan kategori keketatan.
                    </span>
                  </p>
                )}

                <div className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Pelamar",
                      value:
                        hasil.pelamar != null
                          ? formatNumber(hasil.pelamar)
                          : "—",
                      sub: "memilih formasi",
                    },
                    {
                      label: "Submit",
                      value:
                        hasil.submit != null
                          ? formatNumber(hasil.submit)
                          : "—",
                      sub:
                        hasil.persenSubmit != null
                          ? formatPersen(hasil.persenSubmit) + " dari pelamar"
                          : "belum diisi",
                    },
                    {
                      label: "Kebutuhan",
                      value: formatNumber(hasil.kebutuhan),
                      sub: "kursi formasi",
                    },
                    {
                      label: "Belum submit",
                      value:
                        hasil.belumSubmit != null
                          ? formatNumber(hasil.belumSubmit)
                          : "—",
                      sub: "tidak diproses bila lewat batas",
                    },
                    {
                      label: "Rata-rata nasional",
                      value: formatRasio(nasional.rasioSubmit),
                      sub: `rasio submit ${nasional.instansi} instansi`,
                    },
                    {
                      label: "Selisih nasional",
                      value:
                        hasil.rasioSubmit != null
                          ? `${bulat1(hasil.rasioSubmit - nasional.rasioSubmit) >= 0 ? "+" : ""}${formatDesimal(bulat1(hasil.rasioSubmit - nasional.rasioSubmit))}`
                          : "—",
                      sub:
                        hasil.rasioSubmit == null
                          ? "butuh angka submit"
                          : bulat1(hasil.rasioSubmit - nasional.rasioSubmit) >= 0
                            ? "lebih ketat dari rata-rata"
                            : "lebih longgar dari rata-rata",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-cream/10 bg-cream/[0.05] p-3.5"
                    >
                      <p className="font-mono text-[8px] font-bold uppercase tracking-[0.14em] text-cream/45">
                        {item.label}
                      </p>
                      <p className="mt-1.5 font-mono text-[15px] font-bold leading-none text-cream">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[10px] leading-snug text-cream/45">
                        {item.sub}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="relative mt-6 rounded-2xl border border-cream/10 bg-cream/[0.05] p-4">
                  <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                    Cara membaca
                  </p>
                  {hasil.rasioSubmit != null && hasil.submit != null ? (
                    <>
                      <p className="mt-2.5 text-[13px] leading-[1.7] text-cream/70">
                        Ada{" "}
                        <strong className="font-bold text-cream">
                          {formatNumber(hasil.submit)} pendaftar tuntas
                        </strong>{" "}
                        yang memperebutkan{" "}
                        <strong className="font-bold text-cream">
                          {formatNumber(hasil.kebutuhan)} kursi
                        </strong>
                        , atau{" "}
                        <strong className="font-bold text-cream">
                          {formatRasio(hasil.rasioSubmit)} secara rata-rata
                        </strong>
                        . Kalau semua pendaftar tuntas ikut seleksi, satu kursi
                        diperebutkan sekitar{" "}
                        {formatDesimal(bulat1(hasil.rasioSubmit))} orang.
                      </p>
                      {hasil.kategori?.keterangan ? (
                        <p className="mt-2 text-[11px] leading-relaxed text-cream/45">
                          Kategori {hasil.kategori.label}:{" "}
                          {hasil.kategori.keterangan.toLowerCase()}
                        </p>
                      ) : null}
                    </>
                  ) : (
                    <p className="mt-2.5 text-[13px] leading-[1.7] text-cream/70">
                      {hasil.pelamar != null ? (
                        <>
                          Ada{" "}
                          <strong className="font-bold text-cream">
                            {formatNumber(hasil.pelamar)} pelamar
                          </strong>{" "}
                          yang memilih formasi untuk{" "}
                          <strong className="font-bold text-cream">
                            {formatNumber(hasil.kebutuhan)} kursi
                          </strong>
                          , atau rasio pelamar{" "}
                          <strong className="font-bold text-cream">
                            {formatRasio(hasil.rasioPelamar ?? 0)}
                          </strong>
                          . Ini menghitung semua yang memilih formasi, termasuk
                          yang belum submit.
                        </>
                      ) : (
                        <>Isi jumlah pelamar atau submit untuk melihat hasil.</>
                      )}
                    </p>
                  )}
                </div>

                {hasil.submitMelebihiPelamar ? (
                  <p className="relative mt-4 flex items-start gap-2.5 rounded-2xl border border-[#e7a33e]/40 bg-[#e7a33e]/10 px-4 py-3 text-[11px] leading-relaxed text-[#f6d9a8]">
                    <ShieldAlert
                      size={14}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Angka submit lebih besar daripada pelamar. Periksa lagi
                      isianmu — submit selalu bagian dari pelamar.
                    </span>
                  </p>
                ) : null}

                {hasil.pelamarMelebihiKebutuhan &&
                hasil.pelamar != null &&
                hasil.kebutuhan > 0 ? (
                  <p className="relative mt-4 flex items-start gap-2.5 rounded-2xl border border-cream/10 bg-cream/[0.04] px-4 py-3 text-[11px] leading-relaxed text-cream/55">
                    <CircleAlert
                      size={14}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Pelamar melebihi kursi: {formatNumber(hasil.pelamar)}{" "}
                      orang untuk {formatNumber(hasil.kebutuhan)} kursi. Ini
                      kondisi normal pada seleksi CPNS.
                    </span>
                  </p>
                ) : null}
              </>
            ) : (
              <div className="relative mt-8 flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-cream/20 bg-cream/[0.03] px-6 py-14 text-center">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-cream/10 text-lime">
                  <Calculator size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-extrabold tracking-[-0.02em] text-cream">
                  Isi kebutuhan dulu
                </h3>
                <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-cream/50">
                  Masukkan jumlah kursi formasi, lalu pelamar dan/atau submit.
                  Hasilnya muncul otomatis di sini.
                </p>
              </div>
            )}

            <p className="relative mt-auto pt-6 text-[11px] leading-relaxed text-cream/40">
              Rasio ini rata-rata tingkat instansi/formasi. Persaingan nyata di
              satu jabatan bisa jauh berbeda karena syarat, lokasi, dan jumlah
              pelamar per formasi. Kategori keketatan adalah klasifikasi situs
              ini, bukan kategori resmi BKN.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
