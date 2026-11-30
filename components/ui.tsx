"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Magnetic } from "@/components/effects";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "accent" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  magnetic?: boolean;
  icon?: React.ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
};

const sizes = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-5 text-sm",
  lg: "h-[52px] px-7 text-[15px]",
};

const variants = {
  accent: "btn-accent",
  ghost: "btn-ghost",
  outline: "border border-white/15 bg-transparent text-white/85 hover:border-white/35 hover:bg-white/5",
};

export function Button({
  children,
  href,
  onClick,
  variant = "accent",
  size = "md",
  className,
  magnetic,
  icon,
  type = "button",
  disabled,
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {icon}
    </>
  );
  const classes = cn("btn", sizes[size], variants[variant], disabled && "pointer-events-none opacity-50", className);

  if (href) {
    return (
      <Magnetic strength={7}>
        <Link href={href} className={classes} onClick={onClick}>
          {content}
        </Link>
      </Magnetic>
    );
  }

  return (
    <Magnetic strength={magnetic ? 7 : 0}>
      <button type={type} onClick={onClick} className={classes} disabled={disabled}>
        {content}
      </button>
    </Magnetic>
  );
}

export function SectionHead({
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  action?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="mb-3 flex items-center gap-2.5">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[rgb(var(--accent))]" />
            <span className="eyebrow">{eyebrow}</span>
          </div>
        )}
        <h2 className="text-balance text-[clamp(1.6rem,3vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
          {title}
        </h2>
        {description && <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">{description}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="group inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-white/60 transition-colors hover:text-white"
        >
          {action.label}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "premium" | "live";
  className?: string;
}) {
  const tones = {
    neutral: "border-white/10 bg-white/[0.06] text-white/65",
    accent: "border-[rgb(var(--accent)/0.4)] bg-[rgb(var(--accent)/0.14)] text-white/85",
    premium: "border-amber-300/30 bg-amber-300/10 text-amber-200",
    live: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] backdrop-blur",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Stat({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <div className="min-w-0">
      <div className="text-[clamp(1.3rem,2.4vw,1.9rem)] font-semibold tracking-[-0.03em] text-white">{value}</div>
      <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-white/40">{label}</div>
      {note && <div className="mt-1 text-[11px] text-white/30">{note}</div>}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative pb-8 pt-6 sm:pt-10"
    >
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[rgb(var(--accent))] opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[rgb(var(--accent))]" />
        </span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h1 className="mt-4 max-w-4xl text-balance text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/50">{description}</p>
      {children && <div className="mt-7">{children}</div>}
    </motion.header>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: { label: string; href: string };
}) {
  return (
    <div className="glass flex flex-col items-center justify-center rounded-[28px] px-6 py-20 text-center">
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-[rgb(var(--accent))]">
        {icon}
      </div>
      <h3 className="text-lg font-medium text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/45">{description}</p>
      {action && (
        <Button href={action.href} variant="ghost" size="sm" className="mt-6">
          {action.label}
        </Button>
      )}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6 py-4">
      <div>
        <div className="text-sm font-medium text-white/90">{label}</div>
        {description && <div className="mt-1 text-xs leading-relaxed text-white/40">{description}</div>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-300",
          checked
            ? "border-transparent bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))]"
            : "border-white/12 bg-white/10",
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 32 }}
          className={cn(
            "absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow",
            checked ? "left-[22px]" : "left-0.5",
          )}
          style={{ height: 18, width: 18 }}
        />
      </button>
    </div>
  );
}
