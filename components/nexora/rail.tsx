"use client";

import Link from "next/link";
import { ArrowDownToLine, User } from "lucide-react";
import { useStore } from "@/lib/store";
import { designers, formatCount, topThisWeek, type Item } from "@/lib/catalog";
import { Artwork } from "@/components/nexora/tile";
import { NewsletterCard } from "@/components/nexora/newsletter";

function RailCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3.5 ${className ?? ""}`}>
      {children}
    </div>
  );
}

export function SideRail() {
  const { toast } = useStore();

  return (
    <aside className="hidden w-[268px] shrink-0 space-y-3 xl:block">
      <RailCard>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/50">
              <User className="h-4 w-4" />
            </span>
            <span className="text-[13px] text-white/70">Account</span>
          </div>
          <button
            type="button"
            onClick={() => toast("Accounts aren’t part of this build — likes save to your device")}
            className="h-7 rounded-full bg-white px-3 text-[11px] font-semibold text-[#06060d] transition-transform active:scale-95"
          >
            Log in
          </button>
        </div>
      </RailCard>

      <NewsletterCard />

      <RailCard>
        <p className="mb-2.5 text-[12px] font-medium text-white/80">Top this week</p>
        <ol className="space-y-2.5">
          {topThisWeek.map((item, i) => (
            <li key={item.slug}>
              {i === 0 ? (
                <Link href={`/wallpaper/${item.slug}`} className="group flex gap-2.5">
                  <span className="relative h-[92px] w-[54px] shrink-0 overflow-hidden rounded-lg border border-white/10">
                    <Artwork item={item} />
                  </span>
                  <span className="min-w-0 self-center">
                    <span className="block text-[11px] font-semibold text-white/35">#1</span>
                    <span className="mt-0.5 block truncate text-[12px] font-medium text-white group-hover:text-[rgb(var(--accent))]">
                      {item.title}
                    </span>
                    <span className="mt-1 flex items-center gap-1 text-[10.5px] text-white/40">
                      {item.live ? "Live · " : "Still · "}
                      <ArrowDownToLine className="h-2.5 w-2.5" /> {formatCount(item.downloads)}
                    </span>
                  </span>
                </Link>
              ) : (
                <Link href={`/wallpaper/${item.slug}`} className="group flex items-center gap-2.5">
                  <span className="w-3 shrink-0 text-[10px] tabular-nums text-white/25">{i + 1}</span>
                  <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-white/10">
                    <Artwork item={item} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[12px] text-white/80 group-hover:text-white">{item.title}</span>
                    <span className="flex items-center gap-1 text-[10px] text-white/35">
                      <ArrowDownToLine className="h-2.5 w-2.5" /> {formatCount(item.downloads)}
                    </span>
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ol>
      </RailCard>

      <RailCard>
        <p className="mb-2.5 text-[12px] font-medium text-white/80">Top designers</p>
        <ul className="space-y-2">
          {designers.slice(0, 3).map((d) => (
            <li key={d.slug}>
              <Link href={`/designer/${d.slug}`} className="group flex items-center gap-2.5">
                <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full border border-white/10">
                  <img src={d.avatar} alt="" className="h-full w-full object-cover" />
                </span>
                <span className="min-w-0 flex-1 truncate text-[12px] text-white/75 group-hover:text-white">{d.name}</span>
                <span className="text-[10.5px] text-white/30">{formatCount(d.downloads)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </RailCard>

      <RailCard className="space-y-2">
        {[
          { label: "New this week", href: "/wallpapers?sort=new" },
          { label: "AI Upscale — sharp in 4K", href: "/image-upscale" },
          { label: "AI Expand — fit any photo", href: "/outpaint" },
        ].map((l) => (
          <Link
            key={l.label}
            href={l.href}
            className="flex items-center justify-between text-[11.5px] text-white/55 transition-colors hover:text-white"
          >
            {l.label}
            <span aria-hidden>→</span>
          </Link>
        ))}
      </RailCard>
    </aside>
  );
}

export function PageWithRail({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1500px] gap-5 px-4 pt-4 lg:px-6">
      <div className="min-w-0 flex-1">{children}</div>
      <SideRail />
    </div>
  );
}

export function RailPreview({ item }: { item: Item }) {
  return (
    <span className="relative block h-16 w-16 overflow-hidden rounded-lg">
      <Artwork item={item} />
    </span>
  );
}
