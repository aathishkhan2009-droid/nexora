"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import {
  sortItems,
  sortOptions,
  type Item,
  type SectionLayout,
  type SortKey,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { WallpaperTile } from "@/components/nexora/tile";

/* --------------------------------- chips ---------------------------------- */

export function ChipRail({
  chips,
  active,
  onChange,
}: {
  chips: string[];
  active: string;
  onChange: (v: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const all = ["All", ...chips];

  const scrollBy = (dir: number) => scroller.current?.scrollBy({ left: dir * 260, behavior: "smooth" });

  return (
    <div className="relative flex min-w-0 flex-1 items-center gap-1">
      <button
        type="button"
        aria-label="Scroll filters left"
        onClick={() => scrollBy(-1)}
        className="hidden h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:text-white sm:grid"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
      </button>
      <div ref={scroller} className="flex min-w-0 flex-1 gap-1.5 overflow-x-auto no-scrollbar">
        {all.map((chip) => {
          const on = chip === active;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => onChange(chip)}
              aria-pressed={on}
              className={cn(
                "relative shrink-0 rounded-full px-3 py-1.5 text-[12px] transition-colors",
                on ? "text-[#06060d]" : "border border-white/[0.09] bg-white/[0.03] text-white/60 hover:text-white",
              )}
            >
              {on && (
                <motion.span
                  layoutId="chip-active"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{chip}</span>
            </button>
          );
        })}
      </div>
      <button
        type="button"
        aria-label="Scroll filters right"
        onClick={() => scrollBy(1)}
        className="hidden h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white/60 transition-colors hover:text-white sm:grid"
      >
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

/* ------------------------------- sort menu -------------------------------- */

export function SortMenu({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = sortOptions.find((s) => s.key === value)?.label ?? "Best";

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1.5 py-1.5 pl-2 pr-1 text-[12px] text-white/50 transition-colors hover:text-white"
      >
        Sort by: <span className="font-medium text-white/85">{current}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 top-full z-30 mt-1 w-48 overflow-hidden rounded-xl border border-white/10 bg-[#0b0b15] p-1 shadow-2xl"
          >
            {sortOptions.map((s) => (
              <li key={s.key}>
                <button
                  type="button"
                  role="option"
                  aria-selected={s.key === value}
                  onClick={() => {
                    onChange(s.key);
                    setOpen(false);
                  }}
                  className={cn(
                    "w-full rounded-lg px-2.5 py-2 text-left text-[12px] transition-colors",
                    s.key === value ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/[0.06] hover:text-white",
                  )}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --------------------------------- gallery -------------------------------- */

const gridFor = (layout: SectionLayout) =>
  layout === "desktop"
    ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
    : layout === "profile"
      ? "grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6"
      : "grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-5 xl:grid-cols-6";

export function Gallery({
  items,
  layout = "phone",
  chips,
  pageSize = 12,
  initialSort = "best",
  initialTag = "All",
  emptyNote,
}: {
  items: Item[];
  layout?: SectionLayout;
  chips: string[];
  pageSize?: number;
  initialSort?: SortKey;
  initialTag?: string;
  emptyNote?: string;
}) {
  const [tag, setTag] = useState(initialTag);
  const [sort, setSort] = useState<SortKey>(initialSort);
  const [page, setPage] = useState(0);
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTag(initialTag);
    setPage(0);
  }, [initialTag]);

  const filtered = useMemo(() => {
    const list =
      tag === "All"
        ? items
        : items.filter((i) =>
            i.tags.some((t) => t.toLowerCase() === tag.toLowerCase()) ||
            i.category.toLowerCase() === tag.toLowerCase(),
          );
    return sortItems(list, sort);
  }, [items, tag, sort]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pageCount - 1);
  const visible = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);

  const goTo = (next: number) => {
    setPage(Math.max(0, Math.min(next, pageCount - 1)));
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const partnerFor = (item: Item, i: number) => {
    const idx = items.findIndex((x) => x.slug === item.slug);
    return items[(idx + 1) % items.length] ?? items[i];
  };

  return (
    <div ref={topRef}>
      <div className="mb-3 flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
        <ChipRail
          chips={chips}
          active={tag}
          onChange={(v) => {
            setTag(v);
            setPage(0);
          }}
        />
        <SortMenu value={sort} onChange={setSort} />
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-16 text-center">
          <ImageOff className="mb-3 h-6 w-6 text-white/30" />
          <p className="text-sm text-white/70">Nothing here yet</p>
          <p className="mt-1 max-w-sm text-[12px] text-white/40">
            {emptyNote ?? "Try another filter — this collection is still being curated."}
          </p>
          <button
            type="button"
            onClick={() => setTag("All")}
            className="mt-4 rounded-full border border-white/15 px-3.5 py-1.5 text-[11.5px] text-white/70 hover:border-white/35 hover:text-white"
          >
            Clear filter
          </button>
        </div>
      ) : (
        <div className={gridFor(layout)}>
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <WallpaperTile
                key={item.slug}
                item={item}
                index={i}
                layout={layout}
                partner={layout === "pair" ? partnerFor(item, i) : undefined}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {pageCount > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goTo(safePage - 1)}
            disabled={safePage === 0}
            className="rounded-full border border-white/10 px-4 py-2 text-[12px] text-white/60 transition-colors hover:border-white/25 hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            ‹ Previous page
          </button>
          <span className="text-[11.5px] tabular-nums text-white/35">
            Page {safePage + 1} of {pageCount}
          </span>
          <button
            type="button"
            onClick={() => goTo(safePage + 1)}
            disabled={safePage >= pageCount - 1}
            className="rounded-full border border-white/10 px-4 py-2 text-[12px] text-white/60 transition-colors hover:border-white/25 hover:text-white disabled:pointer-events-none disabled:opacity-30"
          >
            Next page ›
          </button>
        </nav>
      )}
    </div>
  );
}
