"use client";

import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

type InstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice?: Promise<{ outcome: "accepted" | "dismissed" }>;
};

const DISMISS_KEY = "nexora.a2hs.dismissed";

export function PwaInstall() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [iosHint, setIosHint] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* registration is optional */
      });
    }

    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      /* storage may be unavailable */
    }

    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const mobile = window.matchMedia("(max-width: 900px)").matches;
    if (dismissed || standalone || !mobile) return;

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
      setVisible(true);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);

    const ua = navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) {
      setIosHint(true);
      setVisible(true);
    }

    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  const install = async () => {
    if (!prompt) return;
    await prompt.prompt();
    await prompt.userChoice;
    dismiss();
  };

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-3 bottom-3 z-[70] sm:hidden">
      <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-white/12 bg-[#0b0b14]/95 p-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.95)] backdrop-blur-xl">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[linear-gradient(140deg,#8b5cf6,#38bdf8)] text-[13px] font-semibold text-[#06060d]">
          N
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11.5px] font-semibold text-white">Add NEXORA to your Home Screen</p>
          <p className="mt-0.5 text-[10.5px] leading-snug text-white/50">
            {prompt
              ? "Faster access to the daily drops, straight from your home screen."
              : iosHint
                ? "Tap the Share icon, then “Add to Home Screen”."
                : "Use your browser menu → Add to Home Screen."}
          </p>
        </div>
        {prompt && (
          <button
            type="button"
            onClick={install}
            className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg bg-white px-2.5 text-[11px] font-semibold text-[#06060d]"
          >
            <Download className="h-3 w-3" /> Add
          </button>
        )}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss add to Home Screen hint"
          className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-white/40 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
