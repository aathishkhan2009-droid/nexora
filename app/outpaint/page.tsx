"use client";

import { useState } from "react";
import { ArrowRight, Crop } from "lucide-react";
import { PageWithRail } from "@/components/nexora/rail";
import { items } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const targets = [
  { id: "iphone", label: "iPhone", ratio: "9 / 19.5", note: "1170 × 2532" },
  { id: "android", label: "Android", ratio: "9 / 20", note: "1080 × 2400" },
  { id: "desktop", label: "Desktop", ratio: "16 / 9", note: "3840 × 2160" },
];

const examples = [
  { id: "wide", label: "Wide photo", slug: "parallax-coast" },
  { id: "square", label: "Square portrait", slug: "pets-cat-royal" },
  { id: "canyon", label: "Mountains", slug: "parallax-canyon" },
];

export default function OutpaintPage() {
  const { toast } = useStore();
  const [target, setTarget] = useState(targets[0]);
  const [example, setExample] = useState(examples[0]);
  const [expanded, setExpanded] = useState(true);
  const item = items.find((i) => i.slug === example.slug) ?? items[0];

  return (
    <PageWithRail>
      <div className="mb-5 rounded-2xl border border-white/[0.07] bg-[linear-gradient(120deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">AI tool</p>
        <h1 className="mt-2 text-[24px] font-semibold tracking-[-0.03em] text-white sm:text-[28px]">AI Expand</h1>
        <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-white/45">
          Turn a square or wide photo into a full wallpaper. Pick a target screen and preview how the frame is
          extended around your subject.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
          <div
            className="relative mx-auto overflow-hidden rounded-xl border border-white/10 bg-black"
            style={{ aspectRatio: target.ratio, maxHeight: 520, width: target.id === "desktop" ? "100%" : "auto" }}
          >
            {expanded && (
              <>
                <img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover blur-2xl opacity-70" />
                <div className="absolute inset-0 bg-black/30" />
              </>
            )}
            <img
              src={item.image}
              alt={item.title}
              className={cn(
                "absolute inset-0 m-auto object-contain transition-all duration-500",
                expanded ? "h-[58%] w-[92%] rounded-md shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)]" : "h-full w-full",
              )}
            />
            {expanded && (
              <div className="absolute inset-x-0 top-[6%] text-center text-[clamp(1.2rem,4vw,2rem)] font-light tabular-nums tracking-tight text-white/80">
                {item.clock}
              </div>
            )}
            <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[9.5px] text-white/70 backdrop-blur">
              {expanded ? `Expanded · ${target.label}` : "Original crop"}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-[11px] text-white/35">{item.title}</span>
            <span className="h-0.5 w-0.5 rounded-full bg-white/25" />
            <span className="text-[11px] text-white/35">{target.note}</span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="mb-2.5 text-[12px] font-medium text-white/80">Target screen</p>
            <div className="grid grid-cols-3 gap-1.5">
              {targets.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTarget(t)}
                  className={cn(
                    "rounded-lg border px-2 py-2 text-[11.5px] transition-colors",
                    t.id === target.id
                      ? "border-transparent bg-white text-[#06060d]"
                      : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <p className="mb-2.5 mt-4 text-[12px] font-medium text-white/80">Example</p>
            <div className="flex flex-wrap gap-1.5">
              {examples.map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setExample(e)}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[11.5px] transition-colors",
                    e.id === example.id
                      ? "border-transparent bg-white text-[#06060d]"
                      : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
                  )}
                >
                  {e.label}
                </button>
              ))}
            </div>

            <label className="mt-4 flex items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 text-[11.5px] text-white/55">
                <Crop className="h-3.5 w-3.5" /> Show expansion
              </span>
              <input
                type="checkbox"
                checked={expanded}
                onChange={(e) => setExpanded(e.target.checked)}
                className="h-4 w-8 accent-[rgb(var(--accent))]"
                aria-label="Show expanded frame"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
            <p className="mb-2 text-[12px] font-medium text-white/80">How it works</p>
            <ul className="space-y-1.5 text-[11.5px] leading-relaxed text-white/40">
              <li>· Finds the focal point so your subject stays centred</li>
              <li>· Extends the frame to any phone or desktop aspect</li>
              <li>· Matches grain and exposure across the new edges</li>
            </ul>
            <p className="mt-3 rounded-lg border border-amber-300/20 bg-amber-300/[0.06] px-2.5 py-2 text-[11px] leading-relaxed text-amber-200/70">
              The preview shows the layout expansion. Generative fill is not available in this build.
            </p>
            <button
              type="button"
              onClick={() => toast("AI expansion isn’t available in this build")}
              className="mt-3 inline-flex h-9 w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))] text-[12px] font-semibold text-[#06060d]"
            >
              Expand a photo <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </PageWithRail>
  );
}
