export type Category = "Abstract" | "Space" | "City" | "Minimal" | "Generative";

export type ArtVariant = "mesh" | "orb" | "lines" | "bloom";

export interface Wallpaper {
  id: string;
  title: string;
  category: Category;
  /** Photo asset path, or null for generated artwork. */
  image: string | null;
  art?: ArtVariant;
  palette: [string, string];
  resolution: string;
  premium: boolean;
  animated: boolean;
  downloads: number;
  likes: number;
  tags: string[];
  author: string;
  added: string;
  description: string;
}

export interface Theme {
  id: string;
  name: string;
  blurb: string;
  accent: string;
  secondary: string;
  surface: string;
  tags: string[];
  premium: boolean;
  downloads: number;
}

export type MotionKind = "aurora" | "particles" | "grid" | "orbs" | "scan" | "shimmer";

export interface MotionPreset {
  id: string;
  name: string;
  blurb: string;
  kind: MotionKind;
  palette: [string, string];
  duration: string;
  premium: boolean;
}

export interface Collection {
  id: string;
  title: string;
  blurb: string;
  cover: string;
  itemIds: string[];
  curator: string;
}

const img = (slug: string) => `/assets/wallpapers/${slug}.jpg`;

export const wallpapers: Wallpaper[] = [
  {
    id: "aurora-veil",
    title: "Aurora Veil",
    category: "Abstract",
    image: img("aurora-veil"),
    palette: ["#8b5cf6", "#38bdf8"],
    resolution: "8K",
    premium: true,
    animated: true,
    downloads: 48210,
    likes: 9821,
    tags: ["aurora", "mountains", "night", "gradient", "cinematic"],
    author: "Nexora Studio",
    added: "2026-11-22",
    description:
      "Layered polar light folding over distant ridges. Ships with a 12-second looping render for live wallpapers.",
  },
  {
    id: "chrome-bloom",
    title: "Chrome Bloom",
    category: "Abstract",
    image: img("chrome-bloom"),
    palette: ["#f472b6", "#22d3ee"],
    resolution: "5K",
    premium: true,
    animated: false,
    downloads: 31904,
    likes: 7422,
    tags: ["chrome", "liquid", "3d", "metallic", "iridescent"],
    author: "Mira Volkov",
    added: "2026-11-18",
    description: "Iridescent glass ribbons caught mid-twist. A harsh, sculptural highlight for wide displays.",
  },
  {
    id: "dunes-dusk",
    title: "Dunes at Dusk",
    category: "Minimal",
    image: img("dunes-dusk"),
    palette: ["#f0abfc", "#fda4af"],
    resolution: "4K",
    premium: false,
    animated: false,
    downloads: 27318,
    likes: 6104,
    tags: ["desert", "dunes", "warm", "minimal", "horizon"],
    author: "Atelier Nord",
    added: "2026-11-14",
    description: "Soft dune crests with a single thread of light. Quiet enough to sit behind your desktop all day.",
  },
  {
    id: "indigo-nebula",
    title: "Indigo Nebula",
    category: "Space",
    image: img("indigo-nebula"),
    palette: ["#4f46e5", "#14b8a6"],
    resolution: "8K",
    premium: true,
    animated: true,
    downloads: 56112,
    likes: 12430,
    tags: ["nebula", "stars", "cosmos", "deep space", "teal"],
    author: "Deep Field Lab",
    added: "2026-11-21",
    description: "A star-forming region rendered at 8K with a slow parallax loop for ultrawide monitors.",
  },
  {
    id: "neon-rain",
    title: "Neon Rain",
    category: "City",
    image: img("neon-rain"),
    palette: ["#a855f7", "#06b6d4"],
    resolution: "5K",
    premium: true,
    animated: true,
    downloads: 41870,
    likes: 8890,
    tags: ["city", "night", "rain", "cyberpunk", "street"],
    author: "Kaito Mori",
    added: "2026-11-19",
    description: "Wet asphalt mirroring signage twenty floors down. Rain streaks animate at 60fps in the live version.",
  },
  {
    id: "liquid-copper",
    title: "Liquid Copper",
    category: "Abstract",
    image: img("liquid-copper"),
    palette: ["#fb923c", "#8b5cf6"],
    resolution: "4K",
    premium: false,
    animated: false,
    downloads: 22409,
    likes: 5233,
    tags: ["metal", "copper", "waves", "sculpture", "warm"],
    author: "Mira Volkov",
    added: "2026-11-11",
    description: "Molten folds of copper against violet shadow — a warm counterpoint to the usual blue-black desk.",
  },
  {
    id: "wire-horizon",
    title: "Wire Horizon",
    category: "City",
    image: img("wire-horizon"),
    palette: ["#22d3ee", "#e879f9"],
    resolution: "4K",
    premium: false,
    animated: true,
    downloads: 30091,
    likes: 6702,
    tags: ["retro", "grid", "synth", "horizon", "neon"],
    author: "Nexora Studio",
    added: "2026-11-09",
    description: "An infinite perspective grid. The animated build drifts toward the horizon at a walking pace.",
  },
  {
    id: "obsidian-silk",
    title: "Obsidian Silk",
    category: "Minimal",
    image: img("obsidian-silk"),
    palette: ["#6d28d9", "#0f172a"],
    resolution: "5K",
    premium: true,
    animated: false,
    downloads: 35672,
    likes: 7911,
    tags: ["dark", "silk", "black", "texture", "elegant"],
    author: "Atelier Nord",
    added: "2026-11-16",
    description: "Near-black fabric with a violet edge of light. Designed to disappear behind your windows.",
  },
  {
    id: "eventide-mesh",
    title: "Eventide Mesh",
    category: "Generative",
    image: null,
    art: "mesh",
    palette: ["#8b5cf6", "#2563eb"],
    resolution: "5K",
    premium: true,
    animated: true,
    downloads: 18220,
    likes: 4408,
    tags: ["mesh", "gradient", "generative", "soft", "mesh gradient"],
    author: "Nexora Lab",
    added: "2026-11-24",
    description: "A seeded mesh gradient that never resolves the same way twice. Exported as lossless PNG.",
  },
  {
    id: "solar-haze",
    title: "Solar Haze",
    category: "Generative",
    image: null,
    art: "bloom",
    palette: ["#fb7185", "#f59e0b"],
    resolution: "4K",
    premium: false,
    animated: false,
    downloads: 12044,
    likes: 3102,
    tags: ["sun", "warm", "haze", "generative", "bloom"],
    author: "Nexora Lab",
    added: "2026-11-24",
    description: "A slow bloom of warm light, generated from a six-stop colour ramp and a single soft light source.",
  },
  {
    id: "prism-fold",
    title: "Prism Fold",
    category: "Generative",
    image: null,
    art: "lines",
    palette: ["#38bdf8", "#a78bfa"],
    resolution: "5K",
    premium: true,
    animated: true,
    downloads: 15870,
    likes: 3990,
    tags: ["prism", "lines", "optical", "generative", "blue"],
    author: "Nexora Lab",
    added: "2026-11-25",
    description: "Fine optical banding that folds into a single vanishing point. Reads as texture from across the room.",
  },
  {
    id: "deep-current",
    title: "Deep Current",
    category: "Generative",
    image: null,
    art: "orb",
    palette: ["#0ea5e9", "#0f766e"],
    resolution: "8K",
    premium: false,
    animated: true,
    downloads: 9840,
    likes: 2211,
    tags: ["orb", "ocean", "teal", "generative", "calm"],
    author: "Nexora Lab",
    added: "2026-11-26",
    description: "A single luminous sphere suspended in deep water. Quiet motion, almost imperceptible drift.",
  },
];

export const categories: Array<Category | "All"> = ["All", "Abstract", "Space", "City", "Minimal", "Generative"];

export const themes: Theme[] = [
  {
    id: "midnight-violet",
    name: "Midnight Violet",
    blurb: "Deep ink surfaces with violet light bleeding from the edges. The house default.",
    accent: "#8b5cf6",
    secondary: "#38bdf8",
    surface: "#08080f",
    tags: ["dark", "violet", "default"],
    premium: false,
    downloads: 24100,
  },
  {
    id: "electric-drift",
    name: "Electric Drift",
    blurb: "Cool electric blue with a cyan sheen. Built for focus and long sessions.",
    accent: "#0ea5e9",
    secondary: "#8b5cf6",
    surface: "#050a12",
    tags: ["blue", "cool", "focus"],
    premium: false,
    downloads: 18960,
  },
  {
    id: "rose-circuit",
    name: "Rose Circuit",
    blurb: "Magenta accents on charcoal. Loud in the right places, calm everywhere else.",
    accent: "#ec4899",
    secondary: "#8b5cf6",
    surface: "#0d0509",
    tags: ["pink", "bold", "editorial"],
    premium: true,
    downloads: 14220,
  },
  {
    id: "emerald-signal",
    name: "Emerald Signal",
    blurb: "A restrained green signal layer — a terminal theme that grew up.",
    accent: "#10b981",
    secondary: "#38bdf8",
    surface: "#04100c",
    tags: ["green", "terminal", "minimal"],
    premium: true,
    downloads: 11050,
  },
  {
    id: "solar-noir",
    name: "Solar Noir",
    blurb: "Amber highlights over true black. Warm, cinematic, slightly filmic.",
    accent: "#f59e0b",
    secondary: "#f43f5e",
    surface: "#0c0703",
    tags: ["amber", "warm", "cinematic"],
    premium: true,
    downloads: 9870,
  },
  {
    id: "monochrome-glass",
    name: "Monochrome Glass",
    blurb: "No hue at all. Pure glass, hairline borders and typographic contrast.",
    accent: "#e5e7eb",
    secondary: "#9ca3af",
    surface: "#0a0a0a",
    tags: ["mono", "glass", "minimal"],
    premium: true,
    downloads: 7740,
  },
];

export const motionPresets: MotionPreset[] = [
  {
    id: "aurora-current",
    name: "Aurora Current",
    blurb: "Three blurred light fields drifting on independent 18–26 second loops.",
    kind: "aurora",
    palette: ["#8b5cf6", "#38bdf8"],
    duration: "26s loop",
    premium: false,
  },
  {
    id: "stellar-dust",
    name: "Stellar Dust",
    blurb: "One hundred and twenty particles on a slow parallax drift with soft bloom.",
    kind: "particles",
    palette: ["#38bdf8", "#a78bfa"],
    duration: "60s loop",
    premium: true,
  },
  {
    id: "infinite-grid",
    name: "Infinite Grid",
    blurb: "A perspective grid travelling toward a horizon that never arrives.",
    kind: "grid",
    palette: ["#22d3ee", "#e879f9"],
    duration: "8s loop",
    premium: false,
  },
  {
    id: "liquid-orbs",
    name: "Liquid Orbs",
    blurb: "Slow spheres of light passing each other. Motion you feel more than you see.",
    kind: "orbs",
    palette: ["#f472b6", "#8b5cf6"],
    duration: "32s loop",
    premium: true,
  },
  {
    id: "scanline",
    name: "Scanline",
    blurb: "A single horizontal sweep down the display every four seconds.",
    kind: "scan",
    palette: ["#10b981", "#38bdf8"],
    duration: "4s loop",
    premium: false,
  },
  {
    id: "silk-shimmer",
    name: "Silk Shimmer",
    blurb: "A light band crossing woven texture — the quietest preset in the library.",
    kind: "shimmer",
    palette: ["#a78bfa", "#f59e0b"],
    duration: "12s loop",
    premium: true,
  },
];

export const collections: Collection[] = [
  {
    id: "after-hours",
    title: "After Hours",
    blurb: "Low light, high contrast. Nine pieces for working past midnight.",
    cover: img("neon-rain"),
    itemIds: ["neon-rain", "obsidian-silk", "aurora-veil", "prism-fold"],
    curator: "Nexora Editorial",
  },
  {
    id: "quiet-surfaces",
    title: "Quiet Surfaces",
    blurb: "Almost nothing happening, beautifully. For screens you actually read on.",
    cover: img("dunes-dusk"),
    itemIds: ["dunes-dusk", "liquid-copper", "obsidian-silk", "deep-current"],
    curator: "Atelier Nord",
  },
  {
    id: "deep-field",
    title: "Deep Field",
    blurb: "Space, nebula and generative light at 8K.",
    cover: img("indigo-nebula"),
    itemIds: ["indigo-nebula", "eventide-mesh", "deep-current"],
    curator: "Deep Field Lab",
  },
  {
    id: "liquid-metal",
    title: "Liquid Metal",
    blurb: "Chrome, copper and glass — hard materials rendered soft.",
    cover: img("chrome-bloom"),
    itemIds: ["chrome-bloom", "liquid-copper", "prism-fold"],
    curator: "Mira Volkov",
  },
];

export const getWallpaper = (id: string) => wallpapers.find((w) => w.id === id);

export const formatCount = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}k` : `${n}`;
