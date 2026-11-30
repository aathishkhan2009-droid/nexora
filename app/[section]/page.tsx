import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageWithRail } from "@/components/nexora/rail";
import { PageHeaderCard } from "@/components/nexora/sections";
import { Gallery } from "@/components/nexora/gallery";
import { sections, sortOptions, type SortKey } from "@/lib/catalog";

export function generateStaticParams() {
  return Object.keys(sections).map((section) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const cfg = sections[section];
  if (!cfg) return { title: "Not found — NEXORA" };
  return { title: `${cfg.title} — NEXORA`, description: cfg.blurb };
}

export default async function SectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ tag?: string; sort?: string }>;
}) {
  const { section } = await params;
  const sp = await searchParams;
  const cfg = sections[section];
  if (!cfg) notFound();

  const initialSort: SortKey = sortOptions.some((s) => s.key === sp.sort) ? (sp.sort as SortKey) : "best";
  const initialTag = sp.tag ?? "All";

  return (
    <PageWithRail>
      <PageHeaderCard title={cfg.title} blurb={cfg.blurb} />
      <Gallery
        key={section}
        items={cfg.items}
        layout={cfg.layout}
        chips={cfg.chips}
        initialSort={initialSort}
        initialTag={initialTag}
        pageSize={12}
      />

      <section className="mt-9 border-t border-white/[0.06] pt-6">
        <h2 className="text-[15px] font-medium text-white/85">About {cfg.title}</h2>
        <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed text-white/40">
          {cfg.blurb} Every piece is available in the sizes Nexora supports, with safe areas already handled for the
          clock and widgets. Tap any wallpaper to open it full size, check the resolution, and download it — or like it
          to keep it in your library on this device.
        </p>

        <h2 className="mt-6 text-[15px] font-medium text-white/85">Related</h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {Object.values(sections)
            .filter((s) => s.slug !== cfg.slug)
            .slice(0, 8)
            .map((s) => (
              <Link
                key={s.slug}
                href={`/${s.slug}`}
                className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[11.5px] text-white/45 transition-colors hover:border-white/20 hover:text-white"
              >
                {s.title.replace(" Wallpapers", "")}
              </Link>
            ))}
        </div>
      </section>
    </PageWithRail>
  );
}
