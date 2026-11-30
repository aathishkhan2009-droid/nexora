"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";

export type AccentKey = "violet" | "electric" | "rose" | "emerald";
export type Density = "comfortable" | "compact";
export type Quality = "4K" | "5K" | "8K";

export interface Settings {
  accent: AccentKey;
  reduceMotion: boolean;
  density: Density;
  quality: Quality;
  autoplay: boolean;
  blur: boolean;
}

interface Persisted {
  favorites: string[];
  saved: string[];
  collectionItems: Record<string, string[]>;
  settings: Settings;
}

const DEFAULTS: Persisted = {
  favorites: [],
  saved: [],
  collectionItems: {},
  settings: {
    accent: "violet",
    reduceMotion: false,
    density: "comfortable",
    quality: "4K",
    autoplay: true,
    blur: true,
  },
};

const KEY = "nexora.store.v1";

interface Toast {
  id: number;
  message: string;
}

interface StoreValue extends Persisted {
  ready: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  addToCollection: (collectionId: string, wallpaperId: string) => void;
  collectionHas: (collectionId: string, wallpaperId: string) => boolean;
  updateSetting: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
  toast: (message: string) => void;
  reset: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Persisted>(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Persisted>;
        setState({
          ...DEFAULTS,
          ...parsed,
          settings: { ...DEFAULTS.settings, ...(parsed.settings ?? {}) },
          collectionItems: parsed.collectionItems ?? {},
        });
      }
    } catch {
      /* ignore malformed storage */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage may be unavailable */
    }
  }, [state, ready]);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.dataset.accent = state.settings.accent;
    root.dataset.reduce = String(state.settings.reduceMotion);
  }, [ready, state.settings.accent, state.settings.reduceMotion]);

  const toast = useCallback((message: string) => {
    const id = ++toastId.current;
    setToasts((prev) => [...prev.slice(-2), { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  }, []);

  const value = useMemo<StoreValue>(() => {
    const toggleIn = (list: string[], id: string) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

    return {
      ...state,
      ready,
      isFavorite: (id) => state.favorites.includes(id),
      toggleFavorite: (id) =>
        setState((s) => {
          const next = toggleIn(s.favorites, id);
          toast(next.includes(id) ? "Added to favourites" : "Removed from favourites");
          return { ...s, favorites: next };
        }),
      isSaved: (id) => state.saved.includes(id),
      toggleSaved: (id) =>
        setState((s) => {
          const next = toggleIn(s.saved, id);
          toast(next.includes(id) ? "Saved to your library" : "Removed from your library");
          return { ...s, saved: next };
        }),
      addToCollection: (collectionId, wallpaperId) =>
        setState((s) => {
          const current = s.collectionItems[collectionId] ?? [];
          if (current.includes(wallpaperId)) {
            toast("Already in this collection");
            return s;
          }
          toast("Added to collection");
          return {
            ...s,
            collectionItems: { ...s.collectionItems, [collectionId]: [...current, wallpaperId] },
          };
        }),
      collectionHas: (collectionId, wallpaperId) =>
        (state.collectionItems[collectionId] ?? []).includes(wallpaperId),
      updateSetting: (key, val) => setState((s) => ({ ...s, settings: { ...s.settings, [key]: val } })),
      toast,
      reset: () => setState(DEFAULTS),
    };
  }, [state, ready, toast]);

  return (
    <StoreContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 flex-col items-center gap-2 px-4">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong rounded-full px-4 py-2.5 text-xs font-medium text-white/90 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] sm:text-sm"
              role="status"
            >
              {t.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
