import {
  Building2,
  Filter,
  Info,
  Layers,
  Scale,
  Users,
} from "lucide-react";
import type { RingkasanRekomendasi } from "@/lib/estimasi";
import { formatDesimal, formatNumber } from "@/lib/format";

export function RekomendasiKriteria({
  ringkasan,
  totalFormasi,
}: {
  ringkasan: RingkasanRekomendasi;
  totalFormasi: number;
}) {
  const kriteria = [
    {
      no: "01",
      icon: Filter,
      judul: "Saring dulu pool kandidat",
      isi: (
        <>
          Hanya formasi{" "}
          <strong className="font-bold text-ink">Umum</strong> (bisa dilamar
          semua pelamar S-1 Informatika), kuota minimal{" "}
          <strong className="font-bold text-ink">
            {ringkasan.batas.kuotaMin} kursi
          </strong>
          , dan estimasi rasio di bawah{" "}
          <strong className="font-bold text-ink">
            {ringkasan.batas.estimasiMaks} : 1
          </strong>{" "}
          (kategori estimasi Longgar atau Moderat).
        </>
      ),
      catatan: `${formatNumber(ringkasan.pool)} formasi lolos dari ${formatNumber(totalFormasi)} formasi S-1 Informatika.`,
    },
    {
      no: "02",
      icon: Scale,
      judul: "Beri skor 0–100",
      isi: (
        <>
          Skor total ={" "}
          <strong className="font-bold text-ink">40% kuota</strong> +{" "}
          <strong className="font-bold text-ink">30% sedikitnya jurusan</strong>{" "}
          + <strong className="font-bold text-ink">30% estimasi rasio</strong>.
          Tiap komponen memakai skala logaritmik dengan patokan dataset: kuota
          maksimum {formatNumber(ringkasan.anchor.maxKuota)} kursi, jurusan{" "}
          {ringkasan.anchor.minJurusan}–
          {ringkasan.anchor.maxJurusan}, estimasi rasio{" "}
          {formatDesimal(ringkasan.anchor.rasioMin)}–
          {formatDesimal(ringkasan.anchor.rasioMaks)} : 1.
        </>
      ),
      catatan:
        "Logaritmik dipilih agar lonjakan kuota 600-an tidak menenggelamkan formasi kuota 10–30.",
    },
    {
      no: "03",
      icon: Users,
      judul: "Batasi dominasi",
      isi: (
        <>
          Maksimal{" "}
          <strong className="font-bold text-ink">
            {ringkasan.batas.maksPerJabatan} formasi
          </strong>{" "}
          untuk kombinasi instansi + nama jabatan yang sama, dan maksimal{" "}
          <strong className="font-bold text-ink">
            {ringkasan.batas.maksPerInstansi} formasi
          </strong>{" "}
          per instansi. Diambil berurutan sampai 30 terpilih atau kandidat yang
          lolos batas habis.
        </>
      ),
      catatan:
        "Tanpa batas ini, satu jabatan dengan puluhan penempatan bisa memenuhi hampir seluruh daftar.",
    },
    {
      no: "04",
      icon: Layers,
      judul: "Hasil akhir",
      isi: (
        <>
          <strong className="font-bold text-ink">
            {ringkasan.total} formasi · {formatNumber(ringkasan.kursi)} kursi ·{" "}
            {ringkasan.instansi} instansi
          </strong>
          . Kuota {ringkasan.kuotaMin}–{formatNumber(ringkasan.kuotaMaks)}{" "}
          kursi; {ringkasan.jumlah10} formasi berkuota ≥ 10 dan{" "}
          {ringkasan.jumlah5} formasi berkuota ≥ 5. Estimasi rasio{" "}
          {formatDesimal(ringkasan.estMin)}–{formatDesimal(ringkasan.estMaks)} :
          1.
        </>
      ),
      catatan: `${ringkasan.fokus10} formasi masuk tier < 10 jurusan · ${ringkasan.lt20} < 20 · ${ringkasan.lt30} < 30.`,
    },
  ];

  return (
    <section className="border-b border-ink/10 bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Kriteria &amp; cara memilih
            </p>
            <h2 className="mt-3 max-w-[42rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Bukan daftar acak: empat langkah{" "}
              <span className="font-display font-normal italic text-ink-soft">
                yang bisa kamu cek ulang.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Semua angka kuota dan jurusan berasal dari data resmi SSCASN.
            Estimasi rasio dan skor adalah model situs ini.
          </p>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kriteria.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.no}
                className="card-lift flex h-full flex-col rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-2xl bg-ink font-mono text-[11px] font-bold text-lime">
                    {item.no}
                  </span>
                  <Icon size={18} className="text-moss" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                  {item.judul}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
                  {item.isi}
                </p>
                <p className="mt-auto pt-4 text-[11px] leading-relaxed text-moss">
                  {item.catatan}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
              <Building2 size={17} className="text-moss" aria-hidden="true" />
              Sebaran {ringkasan.total} formasi rekomendasi per instansi
            </h3>
            <span className="rounded-full border border-ink/10 bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-ink-soft">
              {ringkasan.instansi} instansi · {formatNumber(ringkasan.kursi)} kursi
            </span>
          </div>

          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
            {ringkasan.perInstansi.map((row) => (
              <li
                key={row.instansi}
                className="rounded-2xl border border-ink/10 bg-paper/60 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-moss">
                    {row.singkat}
                  </span>
                  <span className="rounded-full bg-lime px-2 py-0.5 font-mono text-[10px] font-bold text-ink">
                    {row.formasi} formasi
                  </span>
                </div>
                <p className="mt-2 truncate text-[12px] font-semibold text-ink-soft" title={row.instansi}>
                  {row.instansi}
                </p>
                <p className="mt-1 font-display text-[1.7rem] leading-none tracking-[-0.02em] text-ink">
                  {formatNumber(row.kebutuhan)}{" "}
                  <span className="font-sans text-[11px] font-semibold text-ink-soft">
                    kursi
                  </span>
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-5 flex items-start gap-2.5 rounded-2xl border border-ink/10 bg-paper/60 px-4 py-3.5 text-[12px] leading-relaxed text-ink-soft">
            <Info size={14} className="mt-0.5 shrink-0 text-moss" aria-hidden="true" />
            <span>
              Instansi dengan rasio resmi tinggi tetap bisa punya formasi yang
              relatif longgar. Contohnya BGN: rasio submit instansinya
              tergolong sangat ketat, tetapi formasi S-1 Informatika-nya yang
              pilihan jurusannya sedikit tetap punya estimasi di bawah{" "}
              {ringkasan.batas.estimasiMaks} : 1 sehingga ikut masuk. Sebaliknya
              formasi Kemenkum yang estimasinya tinggi otomatis tersaring.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
