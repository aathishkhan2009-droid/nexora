"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, Crown, Heart, Layers, Zap } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { formatCount, formatLong, type ArtVariant, type Item, type SectionLayout } from "@/lib/catalog";

/* ----------------------------- generative art ----------------------------- */

export function GenerativeArt({
  variant,
  palette,
  animated = true,
}: {
  variant: ArtVariant;
  palette: [string, string];
  animated?: boolean;
}) {
  const [a, b] = palette;
  const layers: Record<ArtVariant, string> = {
    mesh: `radial-gradient(65% 65% at 18% 22%, ${a} 0%, transparent 58%),
           radial-gradient(60% 60% at 82% 28%, ${b} 0%, transparent 60%),
           radial-gradient(70% 70% at 55% 92%, ${a}aa 0%, transparent 62%),
           radial-gradient(50% 50% at 70% 70%, ${b}88 0%, transparent 60%),
           linear-gradient(160deg, #0a0a16, #04040a)`,
    bloom: `radial-gradient(circle at 50% 58%, #ffffffdd 0%, ${a} 13%, ${b}88 36%, transparent 66%),
            radial-gradient(circle at 20% 12%, ${a}66, transparent 55%),
            linear-gradient(180deg, #0b0710, #05050c)`,
    lines: `repeating-linear-gradient(112deg, ${a}44 0 2px, transparent 2px 13px),
            radial-gradient(circle at 30% 20%, ${a}, transparent 55%),
            radial-gradient(circle at 80% 80%, ${b}, transparent 58%),
            linear-gradient(150deg, #080814, #04040a)`,
    orb: `radial-gradient(circle at 50% 52%, #ffffffcc 0%, ${a} 17%, ${a}55 36%, transparent 54%),
          conic-gradient(from 210deg at 50% 50%, transparent, ${b}66, transparent 60%),
          linear-gradient(180deg, #05070f, #04040a)`,
  };
  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: layers[variant] }}>
      <div
        className={cn("absolute inset-0 opacity-60 mix-blend-soft-light", animated && "animate-drift-slow")}
        style={{
          background: `radial-gradient(circle at 70% 30%, ${b}66, transparent 55%), radial-gradient(circle at 20% 80%, ${a}55, transparent 50%)`,
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_40%,rgba(4,4,10,0.45))]" />
    </div>
  );
}

export function Artwork({ item, className }: { item: Item; className?: string }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className={cn("h-full w-full object-cover", className)}
      />
    );
  }
  return <GenerativeArt variant={item.art ?? "mesh"} palette={item.palette} />;
}

/* -------------------------------- clock ---------------------------------- */

export function ClockFace({ time, compact }: { time: string; compact?: boolean }) {
  const [h, m] = time.split(":");
  return (
    <div className="pointer-events-none select-none text-center leading-none text-white/90">
      <div
        className={cn(
          "font-light tabular-nums tracking-[-0.04em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]",
          compact ? "text-[clamp(1.6rem,3.6vw,2.6rem)]" : "text-[clamp(2.6rem,8vw,4.4rem)]",
        )}
      >
        {h}:{m}
      </div>
      {!compact && (
        <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/55">Fri 28 Nov</div>
      )}
    </div>
  );
}

/* --------------------------------- tile ----------------------------------- */

export function WallpaperTile({
  item,
  partner,
  layout = "phone",
  index = 0,
  priority,
}: {
  item: Item;
  partner?: Item;
  layout?: SectionLayout;
  index?: number;
  priority?: boolean;
}) {
  const { isFavorite, toggleFavorite } = useStore();
  const liked = isFavorite(item.slug);
  const href = `/wallpaper/${item.slug}`;

  const frame = (i: Item, extra?: string) => (
    <div className={cn("relative h-full w-full overflow-hidden bg-[#0b0b14]", extra)}>
      <Artwork item={i} className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25" />
    </div>
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.035, 0.28), ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-[18px] border border-white/[0.07] bg-[#0b0b14] transition-all duration-500 hover:border-white/20 hover:shadow-[0_30px_70px_-40px_rgba(139,92,246,0.9)]">
        <Link href={href} className="block" aria-label={`${item.title} wallpaper`}>
          {layout === "desktop" ? (
            <div className="relative aspect-[16/10]">{frame(item)}</div>
          ) : layout === "profile" ? (
            <div className="relative aspect-square">{frame(item)}</div>
          ) : layout === "pair" && partner ? (
            <div className="relative aspect-[9/16] p-2">
              <div className="grid h-full grid-cols-2 gap-1.5">
                <div className="relative overflow-hidden rounded-l-[12px]">{frame(item)}</div>
                <div className="relative overflow-hidden rounded-r-[12px]">{frame(partner)}</div>
              </div>
              <div className="absolute inset-x-0 top-4 flex justify-center">
                <ClockFace time={item.clock} compact />
              </div>
            </div>
          ) : (
            <div className="relative aspect-[9/16]">
              {frame(item)}
              <div className="absolute inset-x-0 top-[13%] flex justify-center px-3">
                <ClockFace time={item.clock} compact />
              </div>
            </div>
          )}

          {/* top badges */}
          <div className="absolute left-2.5 top-2.5 flex flex-wrap items-center gap-1.5 pr-8">
            {item.live && (
              <span className="rounded-full bg-black/55 px-2 py-[3px] text-[9px] font-medium uppercase tracking-[0.1em] text-white/90 backdrop-blur-sm">
                Live
              </span>
            )}
            {layout === "pair" && (
              <span className="rounded-full bg-black/55 px-2 py-[3px] text-[9px] uppercase tracking-[0.1em] text-white/80 backdrop-blur-sm">
                Set
              </span>
            )}
            <span className="truncate text-[9.5px] text-white/60">{item.author}</span>
          </div>

          {item.premium && (
            <span className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full bg-black/45 text-amber-300 backdrop-blur-sm">
              <Crown className="h-3 w-3" />
            </span>
          )}

          {/* bottom bar: decorative phone controls (as on the reference) + real like */}
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5">
            <div className="flex items-center gap-1.5" aria-hidden>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white/70 backdrop-blur-sm">
                <Zap className="h-3 w-3" />
              </span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white/70 backdrop-blur-sm">
                <Camera className="h-3 w-3" />
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              {item.depth && (
                <span className="grid h-7 w-7 place-items-center rounded-full bg-black/45 text-white/70 backdrop-blur-sm" aria-hidden>
                  <Layers className="h-3 w-3" />
                </span>
              )}
              <span className="rounded-full bg-black/45 px-2 py-1 text-[9px] tabular-nums text-white/70 backdrop-blur-sm">
                {formatCount(item.downloads)}
              </span>
            </div>
          </div>

          {/* hover title */}
          {layout === "desktop" && (
            <div className="absolute inset-x-0 bottom-0 p-3">
              <p className="text-[13px] font-medium text-white">{item.title}</p>
              <p className="text-[10.5px] text-white/50">
                {item.resolution} · {item.author}
              </p>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => toggleFavorite(item.slug)}
          aria-pressed={liked}
          aria-label={liked ? `Unlike ${item.title}` : `Like ${item.title}`}
          className={cn(
            "absolute bottom-2.5 left-1/2 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border backdrop-blur-sm transition-all duration-300",
            liked
              ? "border-rose-400/50 bg-rose-500/25 text-rose-200"
              : "border-white/15 bg-black/45 text-white/75 opacity-0 group-hover:opacity-100 hover:bg-black/70 focus-visible:opacity-100",
          )}
        >
          <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 px-0.5">
        <Link href={href} className="min-w-0 truncate text-[12px] font-medium text-white/85 hover:text-white">
          {item.title}
        </Link>
        <span className="shrink-0 text-[10px] tabular-nums text-white/30">{formatLong(item.downloads)}</span>
      </div>
    </motion.div>
  );
}
