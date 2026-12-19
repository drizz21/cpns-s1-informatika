import Link from "next/link";
import {
  ArrowUpRight,
  Calculator,
  CircleAlert,
  Sigma,
  ShieldCheck,
} from "lucide-react";
import type { RingkasanRekomendasi } from "@/lib/estimasi";
import { formatDesimal, formatNumber } from "@/lib/format";

export function RekomendasiMetodologi({
  ringkasan,
  snapshotLabel,
  diambilPada,
}: {
  ringkasan: RingkasanRekomendasi;
  snapshotLabel: string;
  diambilPada: string;
}) {
  return (
    <section
      id="metodologi-rekomendasi"
      className="scroll-mt-20 border-b border-ink/10 bg-paper py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Metodologi &amp; batasan
            </p>
            <h2 className="mt-3 max-w-[42rem] text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.55rem]">
              Dari mana angka estimasi{" "}
              <span className="font-display font-normal italic text-ink-soft">
                ini berasal?
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-[1.75] text-ink-soft md:text-right">
            Ditulis terbuka supaya kamu bisa menilai sendiri seberapa jauh angka
            ini layak dipakai.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-6">
          <div className="min-w-0 rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
              <Calculator size={12} aria-hidden="true" />
              Langkah 1 · Estimasi rasio per formasi
            </span>
            <h3 className="mt-4 text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
              Rasio resmi instansi diskalakan dengan kepadatan jurusan
            </h3>
            <p className="mt-2.5 text-[13px] leading-[1.75] text-ink-soft">
              BKN merilis jumlah pelamar dan submit{" "}
              <strong className="font-bold text-ink">per instansi</strong>, bukan
              per formasi. Untuk tiap formasi{" "}
              <em className="font-display text-[15px] italic">i</em> di instansi
              yang punya rilis BKN:
            </p>

            <div className="mt-4 rounded-2xl bg-ink px-4 py-4 font-mono text-[11.5px] leading-relaxed text-lime sm:px-5 sm:text-[12px]">
              <p className="break-words">
                estimasi_i = R_instansi × (m_i / q_i) ÷ (Σm / Σq)
              </p>
              <p className="mt-2 break-words text-[10.5px] text-cream/65 sm:text-[11px]">
                R_instansi = submit ÷ kebutuhan (resmi BKN)
              </p>
              <p className="break-words text-[10.5px] text-cream/65 sm:text-[11px]">
                m_i = jumlah pilihan jurusan · q_i = kuota formasi
              </p>
              <p className="break-words text-[10.5px] text-cream/65 sm:text-[11px]">
                Σm / Σq = rata-rata m/q tertimbang kuota di instansi itu
              </p>
            </div>

            <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.7] text-ink-soft">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-ink">R_instansi</strong>{" "}
                  memakai rasio submit (bukan rasio pelamar) agar sebanding
                  dengan kategori keketatan di halaman rasio. Data BKN:{" "}
                  {snapshotLabel}.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
                <span>
                  <strong className="font-bold text-ink">m/q</strong> mengukur
                  berapa pilihan jurusan per kursi. Formasi dengan lebih sedikit
                  jurusan per kursi diperkirakan relatif lebih longgar; yang
                  lebih banyak diperkirakan lebih ketat.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
                <span>
                  Rata-rata <strong className="font-bold text-ink">Σm/Σq</strong>{" "}
                  dihitung dari seluruh formasi S-1 Informatika di instansi itu
                  (termasuk formasi non-UMUM), lalu estimasi dibulatkan ke 1
                  desimal untuk menentukan kategori.
                </span>
              </li>
            </ul>

            <div className="mt-5 rounded-2xl border border-ink/10 bg-paper/65 p-4">
              <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                Yang perlu diingat
              </p>
              <p className="mt-2 text-[12.5px] leading-[1.7] text-ink-soft">
                Estimasi ini <strong className="font-bold text-ink">bukan</strong>{" "}
                jumlah pelamar sebenarnya, bukan peluang lulus, dan bisa berbeda
                jauh dari kenyataan karena minat pelamar tidak hanya ditentukan
                jumlah jurusan. Formasi dengan estimasi 0,2 : 1 bukan berarti
                pasti sepi — bisa jadi justru banyak pelamar dari jurusan
                tersebut.
              </p>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <div className="min-w-0 rounded-[28px] border border-ink/10 bg-cream p-5 shadow-panel sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss">
                <Sigma size={12} aria-hidden="true" />
                Langkah 2 · Skor 0–100 &amp; seleksi
              </span>
              <h3 className="mt-4 text-[19px] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                Tiga komponen dengan patokan dataset
              </h3>

              <dl className="mt-4 space-y-3.5 text-[13px] leading-[1.65] text-ink-soft">
                <div className="rounded-2xl border border-ink/10 bg-paper/60 p-3.5">
                  <dt className="flex items-center justify-between gap-2 font-bold text-ink">
                    <span>Kuota · bobot 40%</span>
                    <span className="font-mono text-[10px] text-moss">
                      patokan {formatNumber(ringkasan.anchor.maxKuota)} kursi
                    </span>
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] text-ink-soft">
                    100 × ln(1 + q) ÷ ln(1 + {formatNumber(ringkasan.anchor.maxKuota)})
                  </dd>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-paper/60 p-3.5">
                  <dt className="flex items-center justify-between gap-2 font-bold text-ink">
                    <span>Sedikitnya jurusan · bobot 30%</span>
                    <span className="font-mono text-[10px] text-moss">
                      {ringkasan.anchor.minJurusan}–{ringkasan.anchor.maxJurusan} jurusan
                    </span>
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] text-ink-soft">
                    100 × (ln({ringkasan.anchor.maxJurusan + 1}) − ln(m + 1)) ÷ (ln(
                    {ringkasan.anchor.maxJurusan + 1}) − ln(
                    {ringkasan.anchor.minJurusan + 1}))
                  </dd>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-paper/60 p-3.5">
                  <dt className="flex items-center justify-between gap-2 font-bold text-ink">
                    <span>Estimasi rasio · bobot 30%</span>
                    <span className="font-mono text-[10px] text-moss">
                      {formatDesimal(ringkasan.anchor.rasioMin)}–
                      {formatDesimal(ringkasan.anchor.rasioMaks)} : 1
                    </span>
                  </dt>
                  <dd className="mt-1 font-mono text-[11px] text-ink-soft">
                    100 × (ln({formatDesimal(ringkasan.anchor.rasioMaks)}) − ln(est))
                    ÷ (ln({formatDesimal(ringkasan.anchor.rasioMaks)}) − ln(
                    {formatDesimal(ringkasan.anchor.rasioMin)})), dibatasi 0–100
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[12.5px] leading-[1.7] text-ink-soft">
                Pool: formasi UMUM, kuota ≥ {ringkasan.batas.kuotaMin}, estimasi
                &lt; {ringkasan.batas.estimasiMaks} : 1 →{" "}
                <strong className="font-bold text-ink">
                  {formatNumber(ringkasan.pool)} kandidat
                </strong>
                . Urutan: skor menurun, lalu kuota terbesar, jurusan tersedikit,
                estimasi terkecil, nama jabatan A–Z, dan id. Diambil berurutan
                dengan batas {ringkasan.batas.maksPerJabatan} per instansi +
                jabatan dan {ringkasan.batas.maksPerInstansi} per instansi
                sampai {ringkasan.total} formasi.
              </p>
            </div>

            <div className="rounded-[28px] border border-ink/10 bg-ink p-5 text-cream shadow-[0_30px_60px_-38px_rgba(16,42,34,0.8)] sm:p-7">
              <p className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-lime">
                <ShieldCheck size={13} aria-hidden="true" />
                Sumber &amp; batasan
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[12.5px] leading-[1.7] text-cream/70">
                <li className="flex gap-2.5">
                  <CircleAlert size={14} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
                  <span>
                    Kuota, pilihan jurusan, jenis formasi, lokasi, dan
                    persyaratan berasal dari API resmi SSCASN/BKN, diambil{" "}
                    {diambilPada}. Statistik pelamar: rilis BKN {snapshotLabel}.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <CircleAlert size={14} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
                  <span>
                    Tidak ada API resmi maupun sumber valid yang memuat jumlah
                    pelamar per formasi. Karena itu situs ini tidak menampilkan
                    angka pelamar per formasi.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <CircleAlert size={14} className="mt-1 shrink-0 text-lime" aria-hidden="true" />
                  <span>
                    Skor, estimasi rasio, dan kategori keketatan adalah
                    klasifikasi model situs ini — bukan kategori resmi BKN.
                    Keputusan akhir tetap di portal SSCASN.
                  </span>
                </li>
              </ul>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <Link
                  href="/rasio-pelamar/#metodologi-rasio"
                  className="group inline-flex h-11 flex-1 items-center justify-between gap-2 rounded-full bg-lime px-4 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
                >
                  Metodologi rasio pelamar
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/s1-informatika/"
                  className="group inline-flex h-11 flex-1 items-center justify-between gap-2 rounded-full border border-cream/20 bg-cream/[0.05] px-4 text-xs font-bold text-cream transition-colors hover:border-cream/40 hover:bg-cream/10"
                >
                  Jelajahi tier jurusan
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
