import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowDownToLine, Camera, ChevronLeft, Crown, Zap } from "lucide-react";
import { PageWithRail } from "@/components/nexora/rail";
import { Artwork, ClockFace, WallpaperTile } from "@/components/nexora/tile";
import {
  DownloadButton,
  FollowButton,
  LikeButton,
  ReportButton,
  ShareButton,
} from "@/components/nexora/actions";
import { SectionHead } from "@/components/nexora/sections";
import {
  byAuthor,
  formatLong,
  getDesigner,
  getItem,
  items,
  relatedItems,
} from "@/lib/catalog";

export function generateStaticParams() {
  return items.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) return { title: "Not found — NEXORA" };
  return {
    title: `${item.title} — NEXORA`,
    description: item.description,
    openGraph: { images: item.image ? [item.image] : undefined },
  };
}

export default async function WallpaperPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem(slug);
  if (!item) notFound();

  const designer = getDesigner(
    item.author === "Mira Volkov"
      ? "mira-volkov"
      : item.author === "Deep Field Lab"
        ? "deep-field-lab"
        : item.author === "Kaito Mori"
          ? "kaito-mori"
          : item.author === "Atelier Nord"
            ? "atelier-nord"
            : "nexora-studio",
  );
  const more = byAuthor(item.author, item.slug).slice(0, 6);
  const related = relatedItems(item, 12);
  const sectionHref = item.desktop
    ? "/desktop-wallpapers"
    : item.live
      ? "/live-wallpapers"
      : "/hot";

  return (
    <PageWithRail>
      <Link
        href={sectionHref}
        className="mb-3 inline-flex items-center gap-1 text-[12px] text-white/45 transition-colors hover:text-white"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back to {item.desktop ? "desktop wallpapers" : "wallpapers"}
      </Link>

      <article className="rounded-3xl border border-white/[0.07] bg-[linear-gradient(140deg,rgba(255,255,255,0.04),rgba(255,255,255,0.012))] p-4 sm:p-6">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-10">
          {/* preview */}
          <div>
            {item.desktop ? (
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10">
                <Artwork item={item} />
              </div>
            ) : (
              <div className="relative mx-auto w-full max-w-[320px] rounded-[38px] border-[7px] border-[#15151f] bg-black shadow-[0_40px_90px_-40px_rgba(0,0,0,0.95)]">
                <div className="relative aspect-[9/19] overflow-hidden rounded-[31px]">
                  <Artwork item={item} />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/55" />
                  <div className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black/90" />
                  <div className="absolute inset-x-0 top-[16%] flex justify-center">
                    <ClockFace time={item.clock} />
                  </div>
                  <div className="absolute inset-x-0 bottom-4 flex items-end justify-between px-4">
                    <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white/75 backdrop-blur">
                      <Zap className="h-3.5 w-3.5" />
                    </span>
                    <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-black/50 text-white/75 backdrop-blur">
                      <Camera className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="mx-auto mt-4 flex max-w-[320px] items-center justify-center gap-2">
              <LikeButton slug={item.slug} />
              <DownloadButton item={item} className="flex-1" />
              <ShareButton item={item} />
            </div>
          </div>

          {/* information */}
          <div className="min-w-0">
            <p className="text-[11.5px] uppercase tracking-[0.16em] text-white/35">
              {item.live ? "Live wallpapers" : item.desktop ? "Desktop wallpapers" : item.category}
            </p>
            <h1 className="mt-2 flex items-start gap-2 text-[24px] font-semibold leading-tight tracking-[-0.03em] text-white sm:text-[30px]">
              {item.title}
              {item.premium && <Crown className="mt-1 h-4 w-4 shrink-0 text-amber-300" />}
            </h1>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <ArrowDownToLine className="h-3.5 w-3.5" /> {formatLong(item.downloads)} downloads
              </span>
              <span>{item.resolution}</span>
              <ReportButton />
            </div>

            <p className="mt-4 max-w-xl text-[13px] leading-relaxed text-white/55">{item.description}</p>

            {designer && (
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-3">
                <Link href={`/designer/${designer.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                  <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
                    <img src={designer.avatar} alt="" className="h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.14em] text-white/30">Verified designer</span>
                    <span className="block truncate text-[13.5px] font-medium text-white">{designer.name}</span>
                  </span>
                </Link>
                <FollowButton name={designer.name} />
              </div>
            )}

            <div className="mt-5 flex flex-wrap gap-1.5">
              {item.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="rounded-full border border-white/[0.09] px-2.5 py-1 text-[11.5px] text-white/50 transition-colors hover:border-white/25 hover:text-white"
                >
                  {tag}
                </Link>
              ))}
            </div>

            {designer && (
              <div className="mt-7">
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="text-[13px] font-medium text-white/80">More from {designer.name}</h2>
                  <Link href={`/designer/${designer.slug}`} className="text-[11.5px] text-white/40 hover:text-white">
                    View profile →
                  </Link>
                </div>
                {more.length > 0 ? (
                  <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
                    {more.slice(0, 5).map((m) => (
                      <Link key={m.slug} href={`/wallpaper/${m.slug}`} className="group w-[86px] shrink-0">
                        <span className="relative block aspect-[9/16] overflow-hidden rounded-lg border border-white/10">
                          <Artwork item={m} />
                        </span>
                        <span className="mt-1.5 block truncate text-[10.5px] text-white/50 group-hover:text-white">
                          {m.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-[12px] text-white/35">More pieces from this designer are on the way.</p>
                )}
              </div>
            )}
          </div>
        </div>
      </article>

      <section className="mt-9">
        <SectionHead title="More like this" blurb="Same palette, same mood." href="/wallpapers" />
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-5 xl:grid-cols-6">
          {related.map((r, i) => (
            <WallpaperTile key={r.slug} item={r} index={i} layout="phone" />
          ))}
        </div>
      </section>
    </PageWithRail>
  );
}
