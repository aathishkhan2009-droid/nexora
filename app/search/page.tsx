import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import { PageWithRail } from "@/components/nexora/rail";
import { Gallery } from "@/components/nexora/gallery";
import { searchItems, popularSearches } from "@/lib/catalog";

export const metadata: Metadata = { title: "Search — NEXORA" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim();
  const results = searchItems(q);

  return (
    <PageWithRail>
      <div className="mb-5 rounded-2xl border border-white/[0.07] bg-[linear-gradient(120deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-5 sm:p-6">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-white/35">
          <Search className="h-3 w-3" /> Search
        </div>
        <h1 className="mt-2 text-[22px] font-semibold tracking-[-0.025em] text-white sm:text-[26px]">
          {q ? `Results for “${q}”` : "Search wallpapers"}
        </h1>
        <p className="mt-1.5 text-[13px] text-white/45">
          {q ? `${results.length} ${results.length === 1 ? "wallpaper" : "wallpapers"} found.` : "Search by title, tag, category or designer."}
        </p>
        {!q && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {popularSearches.map((s) => (
              <Link
                key={s}
                href={`/search?q=${encodeURIComponent(s)}`}
                className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[11.5px] text-white/50 transition-colors hover:border-white/25 hover:text-white"
              >
                {s}
              </Link>
            ))}
          </div>
        )}
      </div>

      {q && results.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-6 py-16 text-center">
          <p className="text-sm text-white/70">No wallpapers match “{q}”.</p>
          <p className="mx-auto mt-1 max-w-sm text-[12px] text-white/40">
            Try a broader term like “dark”, “space” or “minimal”, or browse a category.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-1.5">
            {["dark", "space", "minimal", "generative", "pets"].map((t) => (
              <Link
                key={t}
                href={`/search?q=${t}`}
                className="rounded-full border border-white/12 px-3 py-1.5 text-[11.5px] text-white/60 hover:border-white/30 hover:text-white"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      ) : q ? (
        <Gallery items={results} chips={[]} pageSize={12} />
      ) : null}
    </PageWithRail>
  );
}
