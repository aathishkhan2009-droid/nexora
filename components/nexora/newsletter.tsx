"use client";

import { useId, useState } from "react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const NEWSLETTER_INBOX = "hello@nexora.app";

export const socials = [
  {
    label: "X",
    href: "https://x.com/nexora",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
        <path d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.5L6.2 22H3l7.3-8.3L1 2h6.4l4.5 6 5-6Zm-1.1 18h1.7L7.3 3.7H5.5L17.8 20Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com/nexora",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className="h-3.5 w-3.5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "Pinterest",
    href: "https://pinterest.com/nexora",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-3.5 w-3.5">
        <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1 .5 1.9 1.6 1.9 1.9 0 3.3-2 3.3-4.9 0-2.6-1.8-4.4-4.4-4.4-3 0-4.8 2.2-4.8 4.6 0 .9.3 1.8.8 2.3.1.1.1.2.1.3l-.3 1.2c0 .2-.2.2-.4.1-1.3-.6-2.1-2.5-2.1-4 0-3.3 2.4-6.3 6.9-6.3 3.6 0 6.4 2.6 6.4 6 0 3.6-2.3 6.5-5.4 6.5-1.1 0-2.1-.6-2.4-1.2l-.7 2.6c-.2.9-.9 2-1.3 2.7A10 10 0 1 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@nexora",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className="h-3.5 w-3.5">
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9.2l5 2.8-5 2.8Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1.5", className)}>
      {socials.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={`NEXORA on ${s.label}`}
            className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-white/60 transition-colors hover:border-white/25 hover:text-white"
          >
            {s.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function NewsletterForm({ className }: { className?: string }) {
  const { toast } = useStore();
  const inputId = useId();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      toast("That email address doesn’t look right");
      return;
    }
    const subject = encodeURIComponent("Subscribe me to the NEXORA wallpaper email");
    const body = encodeURIComponent(`Please add ${value} to the weekly NEXORA wallpaper email.`);
    window.location.href = `mailto:${NEWSLETTER_INBOX}?subject=${subject}&body=${body}`;
    setSent(true);
    toast("Opening your mail app — press send to join");
  };

  return (
    <form onSubmit={submit} className={cn("w-full", className)}>
      <label htmlFor={inputId} className="block text-[12px] font-medium text-white/80">
        New wallpapers, every Friday
      </label>
      <p className="mt-1 text-[11px] leading-relaxed text-white/40">
        One short email with the week’s best drops. Unsubscribe in a single click.
      </p>
      <div className="mt-2.5 flex gap-1.5">
        <input
          id={inputId}
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="h-9 min-w-0 flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 text-[12px] text-white placeholder:text-white/30 focus:border-[rgb(var(--accent)/0.6)] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))] px-3 text-[11.5px] font-semibold text-[#06060d] transition-transform active:scale-[0.97]"
        >
          {sent ? <Check className="h-3.5 w-3.5" /> : null}
          {sent ? "Check email" : "Join"}
        </button>
      </div>
    </form>
  );
}

export function NewsletterCard() {
  return (
    <section
      aria-labelledby="nexora-newsletter-heading"
      className="rounded-2xl border border-white/[0.09] bg-[linear-gradient(150deg,rgba(139,92,246,0.16),rgba(56,189,248,0.06))] p-3.5"
    >
      <h2 id="nexora-newsletter-heading" className="text-[12.5px] font-semibold text-white">
        Newsletter
      </h2>
      <div className="mt-1.5">
        <NewsletterForm />
      </div>
      <SocialLinks className="mt-3" />
      <p className="mt-2 text-[10px] text-white/30">Follow along for daily drops</p>
    </section>
  );
}
