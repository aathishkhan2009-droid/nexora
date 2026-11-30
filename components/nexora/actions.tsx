"use client";

import { useState } from "react";
import { Check, Download, Heart, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useStore } from "@/lib/store";
import type { Item } from "@/lib/catalog";

export function LikeButton({ slug, label, className }: { slug: string; label?: string; className?: string }) {
  const { isFavorite, toggleFavorite } = useStore();
  const liked = isFavorite(slug);
  return (
    <button
      type="button"
      onClick={() => toggleFavorite(slug)}
      aria-pressed={liked}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full border px-4 text-[12.5px] transition-colors",
        liked
          ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
          : "border-white/12 bg-white/[0.05] text-white/70 hover:border-white/30 hover:text-white",
        className,
      )}
    >
      <Heart className={cn("h-4 w-4", liked && "fill-current")} />
      {label ?? (liked ? "Liked" : "Like")}
    </button>
  );
}

export function DownloadButton({ item, className }: { item: Item; className?: string }) {
  const { toast } = useStore();

  const saveFile = (href: string, filename: string) => {
    const ua = navigator.userAgent;
    const isIos =
      /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    if (isIos) {
      window.open(href, "_blank", "noopener");
      toast("Opened full size — press and hold the image, then Save to Photos");
      return;
    }
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast(`Downloading ${item.title}`);
  };

  const download = () => {
    if (item.image) {
      saveFile(item.image, `nexora-${item.slug}.jpg`);
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = 1440;
    canvas.height = 3200;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const [a, b] = item.palette;
    ctx.fillStyle = "#05050c";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const g1 = ctx.createRadialGradient(420, 900, 60, 420, 900, 1500);
    g1.addColorStop(0, a);
    g1.addColorStop(0.6, `${b}66`);
    g1.addColorStop(1, "rgba(4,4,10,0)");
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const g2 = ctx.createRadialGradient(1150, 2400, 60, 1150, 2400, 1200);
    g2.addColorStop(0, `${b}dd`);
    g2.addColorStop(1, "rgba(4,4,10,0)");
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (!blob) {
        toast("Couldn’t export this one — try again");
        return;
      }
      const url = URL.createObjectURL(blob);
      saveFile(url, `nexora-${item.slug}.png`);
      window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
    }, "image/png");
  };

  return (
    <button
      type="button"
      onClick={download}
      className={cn(
        "inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))] px-5 text-[12.5px] font-semibold text-[#06060d] transition-transform active:scale-[0.98]",
        className,
      )}
    >
      <Download className="h-4 w-4" /> Download {item.desktop ? item.resolution.split(" ")[0] : "wallpaper"}
    </button>
  );
}

export function ShareButton({ item }: { item: Item }) {
  const { toast } = useStore();
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/wallpaper/${item.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: item.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast("Link copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast("Couldn’t copy the link");
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      aria-label="Share wallpaper"
      className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-white/70 transition-colors hover:border-white/30 hover:text-white"
    >
      {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Share2 className="h-4 w-4" />}
    </button>
  );
}

export function FollowButton({ name }: { name: string }) {
  const { toast } = useStore();
  const [following, setFollowing] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        setFollowing((f) => !f);
        toast(following ? `Unfollowed ${name}` : `Following ${name}`);
      }}
      aria-pressed={following}
      className={cn(
        "h-9 shrink-0 rounded-full px-4 text-[12px] font-semibold transition-colors",
        following
          ? "border border-white/15 bg-white/[0.06] text-white/70"
          : "bg-white text-[#06060d]",
      )}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}

export function ReportButton() {
  const { toast } = useStore();
  return (
    <button
      type="button"
      onClick={() => toast("Thanks — this wallpaper has been reported for review")}
      className="text-[11.5px] text-white/35 underline-offset-2 transition-colors hover:text-white/70 hover:underline"
    >
      Report
    </button>
  );
}
