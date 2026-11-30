"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

/* ---------------------------------- Aurora --------------------------------- */

export function Aurora() {
  const { settings } = useStore();
  const reduced = useReducedMotion() || settings.reduceMotion;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#04040a]">
      <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_-10%,rgba(88,28,135,0.35),transparent_60%)]" />
      <motion.div
        className="absolute -left-[15%] top-[-10%] h-[70vh] w-[70vh] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgb(var(--accent)/0.45), transparent 65%)" }}
        animate={reduced ? undefined : { x: ["0%", "12%", "-4%", "0%"], y: ["0%", "8%", "14%", "0%"], scale: [1, 1.15, 1.05, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[-10%] top-[8%] h-[60vh] w-[60vh] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgb(var(--accent-2)/0.35), transparent 65%)" }}
        animate={reduced ? undefined : { x: ["0%", "-10%", "6%", "0%"], y: ["0%", "12%", "-6%", "0%"], scale: [1.05, 0.95, 1.12, 1.05] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-25%] left-[25%] h-[70vh] w-[70vh] rounded-full blur-[150px]"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.22), transparent 68%)" }}
        animate={reduced ? undefined : { x: ["0%", "8%", "-8%", "0%"], y: ["0%", "-8%", "4%", "0%"] }}
        transition={{ duration: 38, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(circle at 50% 25%, #000 0%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 25%, #000 0%, transparent 72%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,transparent_20%,rgba(4,4,10,0.85)_75%)]" />
    </div>
  );
}

/* -------------------------------- Cursor glow ------------------------------- */

export function CursorGlow() {
  const { settings } = useStore();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 140, damping: 26, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 140, damping: 26, mass: 0.4 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX - 260);
      y.set(e.clientY - 260);
      setVisible(true);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  if (!settings.blur) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed z-0 hidden h-[520px] w-[520px] rounded-full opacity-70 blur-[90px] lg:block"
      style={{
        x: sx,
        y: sy,
        opacity: visible ? 0.55 : 0,
        background:
          "radial-gradient(circle, rgb(var(--accent)/0.16) 0%, rgb(var(--accent-2)/0.08) 42%, transparent 70%)",
      }}
      transition={{ opacity: { duration: 0.8 } }}
    />
  );
}

/* --------------------------------- Reveal ---------------------------------- */

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const { settings } = useStore();
  const reduced = useReducedMotion() || settings.reduceMotion;

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-80px" }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------- Magnetic -------------------------------- */

export function Magnetic({ children, strength = 14 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.3 });

  return (
    <motion.div
      ref={ref}
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el || window.matchMedia("(pointer: coarse)").matches) return;
        const r = el.getBoundingClientRect();
        x.set(((e.clientX - (r.left + r.width / 2)) / r.width) * strength * 2);
        y.set(((e.clientY - (r.top + r.height / 2)) / r.height) * strength * 2);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------- Marquee --------------------------------- */

export function Marquee({ items, speed }: { items: string[]; speed?: number }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/[0.07] bg-white/[0.015] py-3.5">
      <div className="absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#04040a] to-transparent" />
      <div className="absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#04040a] to-transparent" />
      <motion.div
        className="flex w-max items-center gap-10 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: speed ?? 38, repeat: Infinity, ease: "linear" }}
      >
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 text-xs tracking-[0.22em] text-white/40">
            <span className="uppercase">{item}</span>
            <span className="h-1 w-1 rounded-full bg-white/25" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* -------------------------------- Skeletons -------------------------------- */

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("glass overflow-hidden rounded-[26px] p-0", className)}>
      <div className="skeleton aspect-[16/10] w-full" />
      <div className="space-y-3 p-5">
        <div className="skeleton h-3.5 w-2/3 rounded-full" />
        <div className="skeleton h-3 w-1/3 rounded-full" />
      </div>
    </div>
  );
}

export function useDelayedReady(delay = 620) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), delay);
    return () => window.clearTimeout(t);
  }, [delay]);
  return ready;
}
