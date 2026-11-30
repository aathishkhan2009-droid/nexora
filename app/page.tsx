import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageWithRail } from "@/components/nexora/rail";
import { DesignersRow, Faq, HeroCarousel, SectionHead } from "@/components/nexora/sections";
import { Gallery } from "@/components/nexora/gallery";
import { WallpaperTile } from "@/components/nexora/tile";
import {
  designers,
  items,
  mainNav,
  phoneItems,
  popularCategories,
  popularSearches,
  sections,
} from "@/lib/catalog";

const PHONE_GRID = "grid grid-cols-3 gap-2.5 sm:gap-3.5 lg:grid-cols-5 xl:grid-cols-6";
const PAIR_GRID = "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4";

const trending = [...phoneItems].sort((a, b) => b.likes - a.likes).slice(0, 6);
const liveItems = phoneItems.filter((i) => i.live).slice(0, 6);
const newToday = [...phoneItems].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
const matching = phoneItems.filter((_, i) => i % 2 === 0).slice(0, 4);

const slides = [
  {
    eyebrow: "Top this week",
    title: "Depth effect",
    line: "The clock sits behind the subject. Real parallax on the lock screen.",
    href: "/3d-spatial",
    cta: "Browse depth",
    images: [items.find((i) => i.slug === "depth-veil")!, items.find((i) => i.slug === "anime-rooftop")!],
    glow: "linear-gradient(120deg,#0b3b46 0%,#123a63 45%,#1b1240 100%)",
  },
  {
    eyebrow: "New drop",
    title: "Live wallpapers",
    line: "They move when you wake your phone. 60fps, battery-aware.",
    href: "/live-wallpapers",
    cta: "Browse live",
    images: [items.find((i) => i.slug === "pets-snow-leopard")!, items.find((i) => i.slug === "car-night-run")!],
    glow: "linear-gradient(120deg,#2b0f45 0%,#1e1b5e 50%,#07263a 100%)",
  },
  {
    eyebrow: "Editor’s pick",
    title: "Matching sets",
    line: "One for you, one for your best friend or partner.",
    href: "/matching-wallpapers",
    cta: "Browse pairs",
    images: [items.find((i) => i.slug === "pets-cat-royal")!, items.find((i) => i.slug === "chrome-bloom-portrait")!],
    glow: "linear-gradient(120deg,#3b1030 0%,#251447 55%,#0b1f3a 100%)",
  },
];

export default function HomePage() {
  return (
    <PageWithRail>
      {/* title + hero */}
      <section className="mb-7">
        <h1 className="mb-3 text-[22px] font-semibold tracking-[-0.025em] text-white sm:text-[26px]">
          Free 4K wallpapers for iPhone &amp; Android
        </h1>
        <HeroCarousel slides={slides} />
      </section>

      {/* kinds of wallpaper */}
      <nav aria-label="Kinds of wallpaper" className="mb-9 flex flex-wrap gap-1.5">
        {[
          ["Live", "/live-wallpapers"],
          ["3D", "/3d-spatial"],
          ["Depth", "/walpapers/depth"],
          ["Double", "/double-wallpapers"],
          ["Matching", "/matching-wallpapers"],
          ["Desktop", "/desktop-wallpapers"],
          ["Top designers", "/designer/nexora-studio"],
          ["Pets", "/pets"],
        ].map(([label, href]) => (
          <Link
            key={label}
            href={href === "/walpapers/depth" ? "/3d-spatial" : href}
            className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1.5 text-[12px] text-white/65 transition-colors hover:border-white/25 hover:text-white"
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* trending */}
      <section className="mb-10">
        <SectionHead
          title="Trending this week"
          blurb="What people are downloading right now."
          href="/hot"
        />
        <div className={PHONE_GRID}>
          {trending.map((item, i) => (
            <WallpaperTile key={item.slug} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* designers */}
      <section className="mb-10">
        <SectionHead
          title="Verified designers"
          blurb="Real people behind the wallpapers. Follow them to see their new drops first."
          href="/designer/nexora-studio"
          hrefLabel="Become a designer"
        />
        <DesignersRow designers={designers.slice(0, 3)} />
      </section>

      {/* live */}
      <section className="mb-10">
        <SectionHead
          title="Live wallpapers"
          blurb="They come alive every time you unlock your phone."
          href="/live-wallpapers"
        />
        <div className={PHONE_GRID}>
          {liveItems.map((item, i) => (
            <WallpaperTile key={item.slug} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* categories */}
      <section className="mb-10">
        <SectionHead title="Popular categories" blurb="Pick a style to browse." />
        <div className="flex flex-wrap gap-2">
          {popularCategories.map((c) => (
            <Link
              key={c.label}
              href={c.href}
              className="group flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-2 text-[12.5px] text-white/70 transition-colors hover:border-white/25 hover:text-white"
            >
              {c.label}
              <ArrowUpRight className="h-3 w-3 text-white/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </section>

      {/* matching */}
      <section className="mb-10">
        <SectionHead
          title="Matching pairs"
          blurb="One for you, one for your best friend or partner."
          href="/matching-wallpapers"
        />
        <div className={PAIR_GRID}>
          {matching.map((item, i) => (
            <WallpaperTile key={item.slug} item={item} index={i} layout="pair" partner={matching[(i + 1) % matching.length]} />
          ))}
        </div>
      </section>

      {/* AI tools */}
      <section className="mb-10">
        <SectionHead title="AI tools" blurb="Two helpers for photos that were never meant to be wallpapers." />
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            {
              title: "AI Upscale",
              line: "Make any photo sharp enough for 4K.",
              href: "/image-upscale",
              cta: "Try it free",
              before: items.find((i) => i.slug === "pets-dog-editorial")!,
              after: items.find((i) => i.slug === "pets-snow-leopard")!,
              tag: "Before · 380 × 242",
            },
            {
              title: "AI Expand",
              line: "Turn a square or wide photo into a full wallpaper.",
              href: "/outpaint",
              cta: "See how it works",
              before: items.find((i) => i.slug === "desktop-aurora-veil")!,
              after: items.find((i) => i.slug === "anime-rooftop")!,
              tag: "Example · Wide → iPhone",
            },
          ].map((tool) => (
            <Link
              key={tool.title}
              href={tool.href}
              className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] transition-colors hover:border-white/20"
            >
              <div className="grid grid-cols-2 gap-px bg-white/[0.06]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={tool.before.image} alt="Before" className="h-full w-full object-cover opacity-70 blur-[1.5px]" />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[9px] text-white/70 backdrop-blur">
                    Before
                  </span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={tool.after.image} alt="After" className="h-full w-full object-cover" />
                  <span className="absolute bottom-2 right-2 rounded-full bg-black/60 px-2 py-0.5 text-[9px] text-white/70 backdrop-blur">
                    After · 4K
                  </span>
                </div>
              </div>
              <div className="flex items-end justify-between gap-3 p-4">
                <div>
                  <p className="text-[14px] font-medium text-white">{tool.title}</p>
                  <p className="mt-0.5 text-[12px] text-white/45">{tool.line}</p>
                </div>
                <span className="shrink-0 text-[11.5px] text-[rgb(var(--accent))]">{tool.cta} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* new today */}
      <section className="mb-10">
        <SectionHead
          title="New today"
          blurb="Fresh from our designers and the community."
          href="/community"
        />
        <div className={PHONE_GRID}>
          {newToday.map((item, i) => (
            <WallpaperTile key={item.slug} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* popular searches */}
      <section className="mb-10">
        <SectionHead title="Popular searches" />
        <div className="flex flex-wrap gap-1.5">
          {popularSearches.map((s) => (
            <Link
              key={s}
              href={`/search?q=${encodeURIComponent(s)}`}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11.5px] text-white/45 transition-colors hover:border-white/20 hover:text-white"
            >
              {s}
            </Link>
          ))}
        </div>
      </section>

      {/* more wallpapers */}
      <section className="mb-10">
        <SectionHead
          title="More wallpapers"
          blurb="Search the full catalogue, filter by tag and sort by downloads."
          href="/hot"
        />
        <Gallery items={phoneItems} chips={sections.hot.chips} pageSize={12} />
      </section>

      {/* related + SEO */}
      <section className="mb-8 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
        <h2 className="text-[13px] font-medium text-white/80">Related</h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {["Open World", "New", "Pets", "Anime", "3D Spatial", "Depth effect", "Luxury", "Aesthetic", "Cars", "Nature"].map(
            (t) => (
              <Link
                key={t}
                href={t === "Pets" ? "/pets" : t === "Anime" ? "/search?q=anime" : "/wallpapers"}
                className="rounded-full border border-white/[0.08] px-2.5 py-1 text-[11.5px] text-white/45 transition-colors hover:border-white/20 hover:text-white"
              >
                {t}
              </Link>
            ),
          )}
        </div>
      </section>

      <section className="space-y-5 border-t border-white/[0.06] pt-6">
        <div>
          <h2 className="text-[15px] font-medium text-white/85">Free 4K wallpapers for your phone</h2>
          <p className="mt-2 max-w-3xl text-[12.5px] leading-relaxed text-white/40">
            Every wallpaper on Nexora is made for phone screens: 4K, cut to the right size for iPhone and Android, and
            free to download. Live wallpapers move when you wake your phone, 3D and depth effect wallpapers put the
            clock behind the subject, and matching sets are made for two phones. New designs every day from verified
            designers and the community.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-[15px] font-medium text-white/85">Questions</h2>
          <Faq />
        </div>
      </section>

      <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11.5px] text-white/30">
        {mainNav.slice(0, 8).map((n) => (
          <Link key={n.href} href={n.href} className="hover:text-white">
            {n.label} wallpapers
          </Link>
        ))}
      </div>
    </PageWithRail>
  );
}
