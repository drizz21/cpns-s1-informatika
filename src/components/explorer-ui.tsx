"use client";

import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

export type SelectOption = {
  value: string;
  label: string;
};

export function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  className?: string;
}) {
  return (
    <label htmlFor={id} className={`block ${className}`}>
      <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
        {label}
      </span>
      <span className="relative block">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-12 w-full appearance-none truncate rounded-xl border border-ink/15 bg-white/85 pl-3.5 pr-10 text-[13px] font-semibold text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors hover:border-ink/30 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-soft"
        />
      </span>
    </label>
  );
}

export function SearchField({
  id,
  label,
  value,
  onChange,
  placeholder,
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <label htmlFor={id} className={`block ${className}`}>
      <span className="mb-1.5 block font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink-soft">
        {label}
      </span>
      <span className="relative block">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-moss"
        />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          spellCheck={false}
          className="h-12 w-full rounded-xl border border-ink/15 bg-white/85 pl-10 pr-10 text-[13px] font-medium text-ink placeholder:font-normal placeholder:text-moss/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors hover:border-ink/30 focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        />
        {value ? (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Hapus kata pencarian"
            className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-moss transition-colors hover:bg-paper hover:text-ink"
          >
            <X size={14} aria-hidden="true" />
          </button>
        ) : null}
      </span>
    </label>
  );
}

type PageItem = number | "ellipsis-start" | "ellipsis-end";

function buildPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const pages = new Set<number>([1, total]);

  if (current <= 3) {
    [2, 3, 4, 5].forEach((page) => pages.add(page));
  } else if (current >= total - 2) {
    [total - 4, total - 3, total - 2, total - 1].forEach((page) => pages.add(page));
  } else {
    [current - 1, current, current + 1].forEach((page) => pages.add(page));
  }

  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const items: PageItem[] = [];
  sorted.forEach((page, index) => {
    if (index > 0 && page - sorted[index - 1] > 1) {
      items.push(
        sorted[index - 1] < current ? "ellipsis-start" : "ellipsis-end",
      );
    }
    items.push(page);
  });
  return items;
}

export function Pagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;
  const items = buildPageItems(page, totalPages);

  return (
    <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
      <p className="text-xs text-ink-soft" aria-live="polite">
        Halaman <span className="font-bold text-ink">{page}</span> dari{" "}
        <span className="font-bold text-ink">{totalPages}</span>
      </p>

      <nav className="flex items-center gap-1.5" aria-label="Navigasi halaman">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          aria-label="Halaman sebelumnya"
          className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 bg-cream/70 text-ink transition-colors hover:border-ink/35 hover:bg-cream disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>

        <div className="hidden items-center gap-1 sm:flex">
          {items.map((item) =>
            typeof item === "number" ? (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                aria-label={`Halaman ${item}`}
                aria-current={item === page ? "page" : undefined}
                className={[
                  "grid h-9 min-w-9 place-items-center rounded-full px-2 font-mono text-[11px] font-bold transition-colors",
                  item === page
                    ? "bg-ink text-cream"
                    : "text-ink-soft hover:bg-cream hover:text-ink",
                ].join(" ")}
              >
                {item}
              </button>
            ) : (
              <span
                key={item}
                aria-hidden="true"
                className="grid h-9 w-6 place-items-center text-xs text-moss"
              >
                …
              </span>
            ),
          )}
        </div>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Halaman berikutnya"
          className="grid h-9 w-9 place-items-center rounded-full border border-ink/15 bg-cream/70 text-ink transition-colors hover:border-ink/35 hover:bg-cream disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </nav>
    </div>
  );
}
