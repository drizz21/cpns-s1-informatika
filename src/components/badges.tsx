import { Filter, Star } from "lucide-react";
import { jenisBadgeClass, jenisDotClass } from "@/lib/format";

export function JenisFormasiBadge({
  slug,
  label,
  className = "",
}: {
  slug: string;
  label: string;
  className?: string;
}) {
  return (
    <span
      className={[
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold leading-none",
        jenisBadgeClass(slug),
        className,
      ].join(" ")}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${jenisDotClass(slug)}`}
        aria-hidden="true"
      />
      {label}
    </span>
  );
}

export function FokusBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[10px] font-extrabold leading-none text-ink",
        className,
      ].join(" ")}
    >
      <Filter size={10} strokeWidth={2.8} aria-hidden="true" />
      Fokus &lt; 10 jurusan
    </span>
  );
}

export function ExclusiveBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold leading-none text-lime",
        className,
      ].join(" ")}
    >
      <Star size={10} strokeWidth={2.6} fill="currentColor" aria-hidden="true" />
      Hanya S-1 Informatika
    </span>
  );
}
