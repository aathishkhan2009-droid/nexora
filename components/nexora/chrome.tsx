"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, Search, Sparkles, X } from "lucide-react";
import { mainNav } from "@/lib/catalog";
import { NewsletterForm, SocialLinks } from "@/components/nexora/newsletter";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Logo({ small }: { small?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Nexora home">
      <span
        className={cn(
          "relative grid place-items-center rounded-[11px] bg-[linear-gradient(140deg,#8b5cf6,#38bdf8)] font-semibold text-[#06060d] shadow-[0_8px_24px_-10px_rgba(139,92,246,0.95)]",
          small ? "h-8 w-8 text-[13px]" : "h-9 w-9 text-[15px]",
        )}
      >
        N
      </span>
      <span className={cn("font-semibold tracking-[0.16em] text-white", small ? "text-[13px]" : "text-[15px]")}>
        NEXORA
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { toast } = useStore();
  const [query, setQuery] = useState("");
  const [drawer, setDrawer] = useState(false);

  useEffect(() => setDrawer(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      toast("Type something to search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#05050a]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[62px] w-full max-w-[1500px] items-center gap-3 px-4 lg:px-6">
        <Logo />
        <button
          type="button"
          onClick={() => setDrawer(true)}
          aria-label="Open menu"
          className="ml-1 grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-white/70 lg:hidden"
        >
          <Menu className="h-4 w-4" />
        </button>

        <form onSubmit={submitSearch} className="mx-auto hidden w-full max-w-[640px] flex-1 md:block">
          <div className="group relative">
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-[3px] rounded-full bg-[linear-gradient(115deg,rgba(56,189,248,0.45),rgba(139,92,246,0.5))] opacity-0 blur-[12px] transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-40"
            />
            <div className="search-glass relative flex h-11 items-center gap-2.5 rounded-full px-4 backdrop-blur-[20px] backdrop-saturate-150">
              <Search className="h-4 w-4 shrink-0 text-white/40 transition-colors duration-300 group-focus-within:text-[rgb(var(--accent-2))]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search wallpapers"
                aria-label="Search wallpapers"
                className="h-full w-full bg-transparent text-[13px] text-white placeholder:text-white/30 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-white/40 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/search"
            aria-label="Search"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/65 md:hidden"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            href="/community"
            className="hidden h-9 items-center gap-1.5 rounded-full border border-white/12 px-4 text-[12.5px] text-white/80 transition-colors hover:border-white/30 hover:text-white sm:flex"
          >
            <span className="text-base leading-none">+</span> Submit
          </Link>
          <button
            type="button"
            onClick={() => toast("Accounts aren’t part of this build — library saves to your device")}
            className="h-9 rounded-full bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))] px-4 text-[12.5px] font-semibold text-[#06060d] transition-transform active:scale-95"
          >
            Log in
          </button>
        </div>
      </div>

      {/* desktop nav row */}
      <nav aria-label="Sections" className="mx-auto hidden w-full max-w-[1500px] gap-6 px-4 lg:flex lg:px-6">
        {mainNav.map((n) => {
          const active = pathname === n.href;
          return (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "relative py-2.5 text-[13px] transition-colors",
                active ? "text-white" : "text-white/55 hover:text-white",
              )}
            >
              {n.label}
              {active && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-0 -bottom-px h-[2px] rounded-full bg-[linear-gradient(90deg,rgb(var(--accent)),rgb(var(--accent-2)))]"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* mobile scrollable sections */}
      <div className="flex gap-2 overflow-x-auto px-4 pb-2.5 no-scrollbar lg:hidden">
        {mainNav.slice(0, 8).map((n) => {
          const active = pathname === n.href;
          return (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "shrink-0 rounded-full px-3 py-1.5 text-[12px] transition-colors",
                active
                  ? "bg-[linear-gradient(110deg,rgb(var(--accent)/0.3),rgba(255,255,255,0.06))] text-white"
                  : "bg-white/[0.04] text-white/55",
              )}
            >
              {n.label}
            </Link>
          );
        })}
      </div>

      <AnimatePresence>
        {drawer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div className="absolute inset-0 bg-[#04040a]/95 backdrop-blur-xl" onClick={() => setDrawer(false)} />
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-full flex-col px-5 py-4"
            >
              <div className="flex items-center justify-between pb-6">
                <Logo />
                <button
                  type="button"
                  onClick={() => setDrawer(false)}
                  aria-label="Close menu"
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <form onSubmit={submitSearch} className="search-glass mb-4 flex h-11 items-center gap-2 rounded-full px-4 backdrop-blur-[20px] backdrop-saturate-150">
                <Search className="h-4 w-4 text-white/35" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search wallpapers"
                  aria-label="Search wallpapers"
                  className="h-full w-full bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
              </form>
              <nav className="flex flex-col">
                {mainNav.map((n) => (
                  <Link
                    key={n.href}
                    href={n.href}
                    className={cn(
                      "flex items-center justify-between border-b border-white/[0.06] py-3.5 text-[15px]",
                      pathname === n.href ? "text-white" : "text-white/60",
                    )}
                  >
                    {n.label}
                    <ArrowRight className="h-4 w-4 text-white/25" />
                  </Link>
                ))}
              </nav>
              <div className="mt-auto pt-6">
                <button
                  type="button"
                  onClick={() => toast("Accounts aren’t part of this build")}
                  className="h-11 w-full rounded-full bg-[linear-gradient(120deg,rgb(var(--accent)),rgb(var(--accent-2)))] text-sm font-semibold text-[#06060d]"
                >
                  Log in
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  const columns = [
    {
      title: "Wallpapers",
      links: [
        { label: "4K wallpapers", href: "/wallpapers" },
        { label: "Live wallpapers", href: "/live-wallpapers" },
        { label: "Desktop wallpapers", href: "/desktop-wallpapers" },
        { label: "Matching wallpapers", href: "/matching-wallpapers" },
        { label: "Pets", href: "/pets" },
        { label: "Wallpaper tags", href: "/wallpapers" },
      ],
    },
    {
      title: "Explore",
      links: [
        { label: "Profile pictures", href: "/profile-pictures" },
        { label: "Community", href: "/community" },
        { label: "3D & depth effect", href: "/3d-spatial" },
        { label: "AI Upscale", href: "/image-upscale" },
        { label: "AI Expand", href: "/outpaint" },
        { label: "Designers", href: "/designer/nexora-studio" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Nexora", href: "/" },
        { label: "Submit a wallpaper", href: "/community" },
        { label: "Licensing", href: "/" },
        { label: "Privacy policy", href: "/" },
        { label: "Terms", href: "/" },
      ],
    },
  ];

  return (
    <footer className="mt-14 border-t border-white/[0.07] bg-[#05050a]">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-12 lg:grid-cols-[1.3fr_repeat(3,1fr)] lg:px-6">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/45">
            Free 4K and live wallpapers for iPhone, Android and desktop. Original artwork, updated daily.
          </p>
          <div className="mt-5 max-w-sm">
            <NewsletterForm />
            <SocialLinks className="mt-4" />
          </div>
        </div>

        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <div className="mb-3 text-[10px] uppercase tracking-[0.18em] text-white/30">{col.title}</div>
            <ul className="space-y-2">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-[12.5px] text-white/50 transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="mx-auto flex max-w-[1500px] flex-col gap-3 border-t border-white/[0.06] px-4 pb-28 pt-5 text-[11px] text-white/30 sm:pb-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <span className="flex items-center gap-1.5">
          <Sparkles className="h-3 w-3" /> © 2026 Nexora. Design beyond limits.
        </span>
        <span className="flex gap-5">
          <span>Made for screens worth looking at</span>
        </span>
      </div>
    </footer>
  );
}
