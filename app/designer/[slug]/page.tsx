import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowDownToLine, BadgeCheck, ChevronLeft } from "lucide-react";
import { PageWithRail } from "@/components/nexora/rail";
import { WallpaperTile } from "@/components/nexora/tile";
import { FollowButton } from "@/components/nexora/actions";
import { byAuthor, designers, formatCount, getDesigner } from "@/lib/catalog";

export function generateStaticParams() {
  return designers.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const d = getDesigner(slug);
  return { title: d ? `${d.name} — NEXORA` : "Not found — NEXORA", description: d?.bio };
}

export default async function DesignerPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const designer = getDesigner(slug);
  if (!designer) notFound();
  const work = byAuthor(designer.name);

  return (
    <PageWithRail>
      <Link href="/" className="mb-3 inline-flex items-center gap-1 text-[12px] text-white/45 hover:text-white">
        <ChevronLeft className="h-3.5 w-3.5" /> Home
      </Link>

      <header className="rounded-3xl border border-white/[0.07] bg-[linear-gradient(140deg,rgba(255,255,255,0.05),rgba(255,255,255,0.012))] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-white/10">
            <img src={designer.avatar} alt="" className="h-full w-full object-cover" />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="flex items-center gap-1.5 text-[22px] font-semibold tracking-[-0.025em] text-white">
              {designer.name}
              {designer.verified && <BadgeCheck className="h-4 w-4 text-[rgb(var(--accent))]" />}
            </h1>
            <p className="mt-0.5 text-[12px] text-white/40">
              {designer.handle} ·{" "}
              <span className="inline-flex items-center gap-1">
                <ArrowDownToLine className="h-3 w-3" /> {formatCount(designer.downloads)} downloads this week
              </span>
            </p>
          </div>
          <FollowButton name={designer.name} />
        </div>
        <p className="mt-4 max-w-2xl text-[13px] leading-relaxed text-white/50">{designer.bio}</p>
      </header>

      <section className="mt-7">
        <h2 className="mb-3 text-[15px] font-medium text-white/85">
          {work.length} {work.length === 1 ? "wallpaper" : "wallpapers"}
        </h2>
        {work.length ? (
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-5 xl:grid-cols-6">
            {work.map((item, i) => (
              <WallpaperTile key={item.slug} item={item} index={i} layout={item.desktop ? "desktop" : "phone"} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-5 py-10 text-center text-[12.5px] text-white/40">
            This designer’s first drop is being prepared.
          </p>
        )}
      </section>
    </PageWithRail>
  );
}
