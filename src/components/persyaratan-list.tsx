import { Check, Info, ListChecks, Star } from "lucide-react";
import type { Persyaratan } from "@/lib/types";

type Item = {
  persyaratan: Persyaratan;
  nomor: number;
};

type Group = {
  key: string;
  khusus: string | null;
  items: Item[];
};

function groupPersyaratan(persyaratan: Persyaratan[]): Group[] {
  const umum: Group = { key: "umum", khusus: null, items: [] };
  const khususMap = new Map<string, Group>();

  persyaratan.forEach((item, index) => {
    const entry: Item = { persyaratan: item, nomor: index + 1 };
    if (!item.khusus) {
      umum.items.push(entry);
      return;
    }
    let group = khususMap.get(item.khusus);
    if (!group) {
      group = { key: `khusus-${item.khusus}`, khusus: item.khusus, items: [] };
      khususMap.set(item.khusus, group);
    }
    group.items.push(entry);
  });

  const groups: Group[] = [];
  if (umum.items.length > 0) groups.push(umum);
  groups.push(...khususMap.values());
  return groups;
}

export function PersyaratanList({
  persyaratan,
}: {
  persyaratan: Persyaratan[];
}) {
  const groups = groupPersyaratan(persyaratan);
  const totalWajib = persyaratan.filter((item) => item.wajib).length;
  const totalKhusus = persyaratan.filter((item) => item.khusus).length;
  const totalTambahan = persyaratan.filter((item) => item.tambahan).length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2 w-2 rounded-full bg-forest"
            aria-hidden="true"
          />
          {totalWajib} wajib
        </span>
        {persyaratan.length - totalWajib > 0 ? (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-amber"
              aria-hidden="true"
            />
            {persyaratan.length - totalWajib} tidak wajib
          </span>
        ) : null}
        {totalKhusus > 0 ? (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-sky"
              aria-hidden="true"
            />
            {totalKhusus} persyaratan khusus
          </span>
        ) : null}
        {totalTambahan > 0 ? (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full bg-lime-deep"
              aria-hidden="true"
            />
            {totalTambahan} tambahan panduan SSCASN
          </span>
        ) : null}
      </div>

      <div className="mt-6 space-y-7">
        {groups.map((group) => {
          const label = group.khusus
            ? `Persyaratan khusus · ${group.khusus}`
            : "Persyaratan umum";
          const isKhusus = Boolean(group.khusus);

          return (
            <div key={group.key}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-[13px] font-extrabold uppercase tracking-[0.08em] text-ink">
                  {isKhusus ? (
                    <Star
                      size={13}
                      fill="currentColor"
                      className="text-coral"
                      aria-hidden="true"
                    />
                  ) : (
                    <ListChecks
                      size={14}
                      className="text-moss"
                      aria-hidden="true"
                    />
                  )}
                  {label}
                </h3>
                <span className="rounded-full bg-paper px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                  {group.items.length} item
                </span>
              </div>

              {isKhusus ? (
                <p className="mt-2.5 rounded-xl border border-ink/10 bg-paper/60 px-3.5 py-2.5 text-xs leading-relaxed text-ink-soft">
                  Hanya berlaku bagi pelamar pada kategori{" "}
                  <strong className="font-bold text-ink">{group.khusus}</strong>.
                  Siapkan dokumen ini jika kamu melamar melalui jalur tersebut.
                </p>
              ) : null}

              <ol className="mt-3 space-y-2.5">
                {group.items.map(({ persyaratan: item, nomor }) => (
                  <li
                    key={`${nomor}-${item.nama.slice(0, 24)}`}
                    className="flex items-start gap-3.5 rounded-2xl border border-ink/10 bg-paper/45 p-4"
                  >
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-cream font-mono text-[10px] font-bold text-ink-soft">
                      {nomor}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] leading-[1.7] text-ink">
                        {item.nama}
                      </p>
                      {item.catatan ? (
                        <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-ink-soft">
                          <Info
                            size={13}
                            className="mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          {item.catatan}
                        </p>
                      ) : null}
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {item.wajib ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-forest px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-cream">
                            <Check size={9} strokeWidth={3} aria-hidden="true" />
                            Wajib
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-full bg-amber-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#75460f]">
                            Tidak wajib
                          </span>
                        )}
                        {item.khusus && !isKhusus ? (
                          <span className="inline-flex items-center rounded-full bg-[#e3f0f8] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#1c4b69]">
                            Khusus {item.khusus}
                          </span>
                        ) : null}
                        {item.tambahan ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-lime-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-ink">
                            <Star
                              size={8}
                              fill="currentColor"
                              aria-hidden="true"
                            />
                            Tambahan panduan SSCASN
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          );
        })}
      </div>
    </div>
  );
}
