"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, BadgeCheck, ChevronLeft, ChevronRight, Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";
import { faqs, formatCount, type Designer, type Item } from "@/lib/catalog";
import { Artwork, GenerativeArt } from "@/components/nexora/tile";

/* ------------------------------ section head ------------------------------ */

export function SectionHead({
  title,
  blurb,
  href,
  hrefLabel = "View all",
}: {
  title: string;
  blurb?: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-[21px]">{title}</h2>
        {blurb && <p className="mt-1 text-[12.5px] text-white/45">{blurb}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="group flex shrink-0 items-center gap-1 text-[12px] text-white/50 transition-colors hover:text-white"
        >
          {hrefLabel} <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      )}
    </div>
  );
}

/* ----------------------------- page header card --------------------------- */

export function PageHeaderCard({ title, blurb }: { title: string; blurb: string }) {
  return (
    <div className="mb-5 rounded-2xl border border-white/[0.07] bg-[linear-gradient(120deg,rgba(255,255,255,0.045),rgba(255,255,255,0.012))] p-5 sm:p-6">
      <h1 className="text-[22px] font-semibold tracking-[-0.025em] text-white sm:text-[26px]">{title}</h1>
      <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-white/45">{blurb}</p>
    </div>
  );
}

/* ------------------------------- hero carousel ---------------------------- */

interface Slide {
  eyebrow: string;
  title: string;
  line: string;
  href: string;
  cta: string;
  images: Item[];
  glow: string;
}

export function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    if (paused) return;
    timer.current = window.setTimeout(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [index, paused, slides.length]);

  const slide = slides[index];

  return (
    <div
      className="relative overflow-hidden rounded-[26px] border border-white/[0.08]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 transition-colors duration-700" style={{ background: slide.glow }} />
      <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_20%_0%,rgba(255,255,255,0.10),transparent_55%)]" />

      <div className="relative grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/55">{slide.eyebrow}</p>
            <h2 className="mt-2.5 text-[clamp(1.9rem,4.2vw,3rem)] font-semibold leading-[1] tracking-[-0.035em] text-white">
              {slide.title}
            </h2>
            <p className="mt-2.5 max-w-sm text-[13px] text-white/60">{slide.line}</p>
            <Link
              href={slide.href}
              className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-white transition-opacity hover:opacity-80"
            >
              {slide.cta} <span aria-hidden>→</span>
            </Link>
          </motion.div>
        </AnimatePresence>

        <div className="relative flex h-[210px] items-center justify-center sm:h-[290px] lg:h-[330px]">
          {slide.images.slice(0, 2).map((item, i) => (
            <motion.div
              key={item.slug}
              initial={false}
              animate={{
                rotate: i === 0 ? -7 : 5,
                y: i === 0 ? 6 : -6,
                x: i === 0 ? -44 : 46,
                scale: i === 0 ? 1 : 0.94,
              }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute h-[92%] w-[42%] overflow-hidden rounded-[16px] border border-white/25 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.9)]"
            >
              <Artwork item={item} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-x-0 top-3 text-center text-[clamp(1.1rem,2.6vw,1.7rem)] font-light tabular-nums tracking-tight text-white/90">
                {item.clock}
              </div>
              <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5 text-white/50">
                <span className="h-6 w-6 rounded-full border border-white/25 bg-black/30 backdrop-blur-sm" />
                <span className="h-6 w-6 rounded-full border border-white/25 bg-black/30 backdrop-blur-sm" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-center gap-1.5 pb-4">
        {slides.map((s, i) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${s.title}`}
            aria-current={i === index}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              i === index ? "w-6 bg-white" : "w-1.5 bg-white/30 hover:bg-white/60",
            )}
          />
        ))}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}
          className="absolute left-3 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-black/25 text-white/70 backdrop-blur-sm hover:text-white"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => setIndex((i) => (i + 1) % slides.length)}
          className="absolute right-3 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-black/25 text-white/70 backdrop-blur-sm hover:text-white"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

/* ----------------------------- designers row ------------------------------ */

export function DesignersRow({ designers }: { designers: Designer[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {designers.map((d) => (
        <Link
          key={d.slug}
          href={`/designer/${d.slug}`}
          className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3 transition-colors hover:border-white/20"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/10">
            <img src={d.avatar} alt="" className="h-full w-full object-cover" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-1 text-[12.5px] font-medium text-white">
              {d.name}
              {d.verified && <BadgeCheck className="h-3.5 w-3.5 text-[rgb(var(--accent))]" />}
            </span>
            <span className="mt-0.5 flex items-center gap-1 text-[10.5px] text-white/40">
              <ArrowDownToLine className="h-2.5 w-2.5" /> {formatCount(d.downloads)} downloads this week
            </span>
          </span>
          <span className="shrink-0 text-[10.5px] text-white/35 group-hover:text-white">View</span>
        </Link>
      ))}
    </div>
  );
}

/* --------------------------------- FAQ ------------------------------------ */

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/[0.06] rounded-2xl border border-white/[0.07] bg-white/[0.02]">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left"
            >
              <span className="text-[13px] text-white/80">{f.q}</span>
              {isOpen ? <Minus className="h-3.5 w-3.5 text-white/40" /> : <Plus className="h-3.5 w-3.5 text-white/40" />}
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-[12.5px] leading-relaxed text-white/45">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------ small tiles ------------------------------- */

export function MiniArt({ item, className }: { item: Item; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden rounded-md", className)}>
      {item.image ? <img src={item.image} alt="" className="h-full w-full object-cover" /> : <GenerativeArt variant={item.art ?? "mesh"} palette={item.palette} />}
    </span>
  );
}
