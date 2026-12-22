import {
  ArrowUpRight,
  CircleAlert,
  Database,
  ExternalLink,
  Info,
  ShieldAlert,
} from "lucide-react";
import type { StatistikPelamar } from "@/lib/types";
import { formatNumber } from "@/lib/format";

export function RasioMetodologi({ data }: { data: StatistikPelamar }) {
  const langkah = [
    {
      no: "01",
      title: "Pelamar & submit dari rilis resmi BKN",
      body: "Jumlah pelamar dan submit per instansi disalin dari infografis resmi BKN di akun Instagram @bkngoidofficial. BKN merilisnya berkala selama masa pendaftaran.",
    },
    {
      no: "02",
      title: "Kebutuhan dari data formasi resmi",
      body: "Jumlah kursi per instansi dihitung dari API formasi resmi SSCASN untuk event Seleksi CASN Nasional 2026, disaring hanya jenis pengadaan CPNS.",
    },
    {
      no: "03",
      title: "Rasio dihitung situs ini",
      body: "Rasio pelamar = pelamar ÷ kebutuhan. Rasio submit = submit ÷ kebutuhan. Keduanya dibulatkan 1 desimal. BKN tidak menerbitkan angka rasio ini.",
    },
    {
      no: "04",
      title: "Kategori keketatan bukan resmi BKN",
      body: "Pengelompokan longgar / moderat / ketat / sangat ketat adalah klasifikasi situs ini dengan ambang eksplisit, bukan kategori resmi BKN atau KemenPAN-RB.",
    },
  ];

  return (
    <section
      id="metodologi-rasio"
      className="scroll-mt-20 border-b border-ink/10 bg-paper-deep/55 py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-14">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-moss">
              Metodologi &amp; batasan
            </p>
            <h2 className="mt-3 text-balance text-[2rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[2.5rem]">
              Angka resmi,{" "}
              <span className="font-display font-normal italic text-ink-soft">
                hitungan transparan.
              </span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-[1.8] text-ink-soft">
              Situs ini bukan milik BKN atau instansi mana pun. Semua angka
              pelamar dan submit adalah salinan statis dari rilis BKN{" "}
              {data.snapshot.label}, bukan data live. Selalu cek portal SSCASN
              untuk angka terbaru.
            </p>

            <div className="mt-7 rounded-2xl border border-ink/10 bg-cream p-5">
              <p className="flex items-center gap-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-moss">
                <Database size={13} aria-hidden="true" />
                Sumber data
              </p>
              <ul className="mt-3.5 space-y-3 text-[13px] leading-relaxed text-ink-soft">
                <li>
                  <strong className="font-bold text-ink">
                    Pelamar &amp; submit:
                  </strong>{" "}
                  {data.sumber.kanal}, snapshot {data.snapshot.label}.
                </li>
                <li>
                  <strong className="font-bold text-ink">Kebutuhan:</strong>{" "}
                  {data.sumber.kebutuhan_nama}.
                </li>
                <li>
                  <strong className="font-bold text-ink">Total nasional:</strong>{" "}
                  {formatNumber(data.konteks.total_formasi_cpns_nasional_2026)}{" "}
                  formasi CPNS 2026; {formatNumber(data.ringkasan.kebutuhan)}{" "}
                  di antaranya berada di {data.ringkasan.instansi} instansi yang
                  masuk rilis pelamar BKN.
                </li>
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              {data.tautan_pendukung.map((tautan) => (
                <a
                  key={tautan.url}
                  href={tautan.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-cream/70 px-3.5 py-2 text-[11px] font-bold text-ink transition-colors hover:border-ink/35 hover:bg-cream"
                >
                  {tautan.nama}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <ol className="grid gap-3 sm:grid-cols-2">
              {langkah.map((item) => (
                <li
                  key={item.no}
                  className="rounded-2xl border border-ink/10 bg-cream p-4 sm:p-5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink font-mono text-[10px] font-bold text-lime">
                    {item.no}
                  </span>
                  <h3 className="mt-3.5 text-[14px] font-extrabold leading-snug tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-[1.7] text-ink-soft">
                    {item.body}
                  </p>
                </li>
              ))}
            </ol>

            <div className="rounded-[26px] border border-ink/10 bg-cream p-5 shadow-card sm:p-6">
              <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                <Info size={16} className="text-moss" aria-hidden="true" />
                Definisi yang dipakai
              </h3>
              <dl className="mt-4 divide-y divide-ink/10">
                {[
                  { label: "Pelamar", value: data.definisi.pelamar },
                  { label: "Submit", value: data.definisi.submit },
                  { label: "Kebutuhan", value: data.definisi.kebutuhan },
                  {
                    label: "Rasio pelamar",
                    value: data.definisi.rasio_pelamar,
                  },
                  { label: "Rasio submit", value: data.definisi.rasio_submit },
                  {
                    label: "Persentase submit",
                    value: data.definisi.persen_submit,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-4"
                  >
                    <dt className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-moss sm:pt-0.5">
                      {row.label}
                    </dt>
                    <dd className="text-[12px] leading-[1.65] text-ink-soft">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-[26px] border border-[#e7a33e]/40 bg-amber-soft/70 p-5 sm:p-6">
              <h3 className="flex items-center gap-2 text-[15px] font-extrabold tracking-[-0.02em] text-ink">
                <ShieldAlert
                  size={16}
                  className="text-[#9a5f14]"
                  aria-hidden="true"
                />
                Yang perlu diingat
              </h3>
              <ul className="mt-4 space-y-2.5 text-[12px] leading-[1.7] text-ink-soft">
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9761c]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-bold text-ink">
                      Tidak ada data pelamar per formasi.
                    </strong>{" "}
                    BKN belum merilis jumlah pelamar per jabatan atau formasi.
                    Rasio resmi di sini hanya per instansi.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9761c]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-bold text-ink">
                      Rasio bukan peluang lulus.
                    </strong>{" "}
                    Angka ini rata-rata seluruh formasi di instansi. Persaingan
                    satu jabatan bisa jauh berbeda karena syarat, lokasi, dan
                    jumlah pelamar.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9761c]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-bold text-ink">
                      Data statis, bukan real-time.
                    </strong>{" "}
                    Angka diambil dari rilis {data.snapshot.label}. Pendaftaran
                    CPNS 2026 masih berjalan (diperpanjang sampai 27 Desember 2026
                    23.59 WIB), jadi angka terbaru bisa berbeda.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span
                    className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9761c]"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-bold text-ink">
                      Kategori keketatan bukan resmi BKN.
                    </strong>{" "}
                    Tiap situs memakai ambang berbeda. Ambang yang dipakai situs
                    ini tercantum di kalkulator dan tabel.
                  </span>
                </li>
                {data.belum_ada_data.map((item) => (
                  <li key={item.singkat} className="flex gap-2.5">
                    <span
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b9761c]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-bold text-ink">
                        {item.singkat} belum ada data.
                      </strong>{" "}
                      {item.catatan}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 rounded-[26px] bg-ink p-5 text-cream sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-6">
              <div className="flex items-start gap-3">
                <CircleAlert
                  size={17}
                  className="mt-0.5 shrink-0 text-lime"
                  aria-hidden="true"
                />
                <p className="text-[13px] leading-[1.7] text-cream/70">
                  Cek angka terbaru dan syarat resmi langsung di portal SSCASN
                  BKN sebelum mendaftar.
                </p>
              </div>
              <a
                href={data.sumber.portal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-lime px-5 text-xs font-bold text-ink transition-colors hover:bg-lime-soft"
              >
                Buka portal SSCASN
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
