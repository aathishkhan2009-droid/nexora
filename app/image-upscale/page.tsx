"use client";

import { useState } from "react";
import { ArrowRight, MoveHorizontal } from "lucide-react";
import { PageWithRail } from "@/components/nexora/rail";
import { items } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const examples = [
  { id: "old-photo", label: "Old photo", slug: "pets-dog-editorial", note: "380 × 242" },
  { id: "social", label: "Saved from social", slug: "pets-cat-royal", note: "720 × 900" },
  { id: "wallpaper", label: "Wallpaper", slug: "anime-rooftop", note: "1080 × 1920" },
];

export default function UpscalePage() {
  const { toast } = useStore();
  const [active, setActive] = useState(0);
  const [split, setSplit] = useState(52);
  const example = examples[active];
  const item = items.find((i) => i.slug === example.slug)!;

  return (
    <PageWithRail>
      <div className="mb-5 rounded-2xl border border-white/[0.07] bg-[linear-gradient(120deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">AI tool</p>
        <h1 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-white sm:text-[28px]">AI Upscale</h1>
        <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-white/45">
          Make any photo sharp enough for 4K. Drag the handle to compare a soft, low-resolution source with the
          upscaled result.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-black">
          <div className="relative aspect-[4/5] sm:aspect-[16/11]">
            <img
              src={item.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              style={{ filter: "blur(6px) saturate(0.85) contrast(0.9)", transform: "scale(1.04)" }}
            />
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${split}%` }}>
              <img
                src={item.image}
                alt={`${item.title} upscaled preview`}
                className="absolute inset-0 h-full w-full object-cover"
                style={{ width: `${(100 / split) * 100}%`, maxWidth: "none" }}
              />
            </div>
            <div
              className="absolute inset-y-0 w-[2px] bg-white/80"
              style={{ left: `${split}%` }}
              aria-hidden
            />
            <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] text-white/70 backdrop-blur">
              Before · {example.note}
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] text-white/70 backdrop-blur">
              After · 4K
            </span>
          </div>

          <label className="flex items-center gap-3 border-t border-white/[0.08] px-4 py-3">
            <MoveHorizontal className="h-4 w-4 shrink-0 text-white/40" />
            <input
              type="range"
              min={8}
              max={92}
              value={split}
              onChange={(e) => setSplit(Number(e.target.value))}
              aria-label="Compare before and after"
              className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[rgb(var(--accent))]"
            />
            <span className="w-9 shrink-0 text-right text-[11px] tabular-nums text-white/40">{split}%</span>
          </label>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="mb-2.5 text-[12px] font-medium text-white/80">Try an example</p>
            <div className="flex flex-wrap gap-1.5">
              {examples.map((e, i) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => {
                    setActive(i);
                    setSplit(52);
                  }}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[11.5px] transition-colors",
                    i === active
                      ? "border-transparent bg-white text-[#06060d]"
                      : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
                  )}
                >
                  {e.label}
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11.5px] leading-relaxed text-white/35">
              {item.title} · {item.resolution}
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="mb-2 text-[12px] font-medium text-white/80">What it does</p>
            <ul className="space-y-1.5 text-[11.5px] leading-relaxed text-white/40">
              <li>· Rebuilds edges at 2× and 4× without the plastic look</li>
              <li>· Keeps grain, film texture and skin tone intact</li>
              <li>· Exports phone and desktop crops in one pass</li>
            </ul>
            <p className="mt-3 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-2.5 py-2 text-[11px] leading-relaxed text-amber-200/70">
              This is an interactive preview of the comparison. Image processing itself is not wired up in this build.
            </p>
            <button
              type="button"
              onClick={() => toast("AI processing isn’t available in this build")}
              className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))] text-[12px] font-semibold text-[#06060d]"
            >
              Upscale a photo <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </PageWithRail>
  );
}
