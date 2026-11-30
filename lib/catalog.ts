export type ArtVariant = "mesh" | "orb" | "lines" | "bloom";

export interface Item {
  slug: string;
  title: string;
  author: string;
  date: string;
  image?: string;
  art?: ArtVariant;
  palette: [string, string];
  downloads: number;
  likes: number;
  clock: string;
  resolution: string;
  premium: boolean;
  live?: boolean;
  depth?: boolean;
  spatial?: boolean;
  double?: boolean;
  matching?: boolean;
  duo?: boolean;
  desktop?: boolean;
  profile?: boolean;
  community?: boolean;
  pet?: boolean;
  tags: string[];
  category: string;
  description: string;
}

export interface Designer {
  slug: string;
  name: string;
  handle: string;
  downloads: number;
  verified: boolean;
  avatar: string;
  bio: string;
}

const img = (file: string) => `/assets/wallpapers/${file}`;

/* --------------------------- portrait photography -------------------------- */

const portraitPhotos: Item[] = [
  {
    slug: "pets-cat-royal",
    title: "Royal Tabby at Dusk",
    author: "Atelier Nord",
    date: "2026-11-27",
    image: img("pets-cat.jpg"),
    palette: ["#8b5cf6", "#0d9488"],
    downloads: 18420,
    likes: 3120,
    clock: "9:30",
    resolution: "1080 × 1920",
    premium: true,
    live: true,
    pet: true,
    profile: true,
    tags: ["pets", "cat", "portrait", "cinematic", "dark"],
    category: "Pets",
    description:
      "Rim-lit tabby on a teal-violet backdrop. The clock sits behind the ears in the live version.",
  },
  {
    slug: "pets-dog-editorial",
    title: "Studio Hound",
    author: "Atelier Nord",
    date: "2026-11-26",
    image: img("pets-dog.jpg"),
    palette: ["#a78bfa", "#111827"],
    downloads: 12980,
    likes: 2410,
    clock: "11:30",
    resolution: "1080 × 1920",
    premium: false,
    pet: true,
    profile: true,
    tags: ["pets", "dog", "portrait", "editorial", "dark"],
    category: "Pets",
    description: "A quiet, editorial dog portrait in low light. Reads well under any clock style.",
  },
  {
    slug: "pets-snow-leopard",
    title: "Snow Leopard, Blue Hour",
    author: "Deep Field Lab",
    date: "2026-11-25",
    image: img("pets-leopard.jpg"),
    palette: ["#38bdf8", "#1e1b4b"],
    downloads: 22140,
    likes: 4020,
    clock: "2:47",
    resolution: "1080 × 1920",
    premium: true,
    live: true,
    pet: true,
    tags: ["pets", "wildlife", "snow", "blue hour", "cinematic"],
    category: "Pets",
    description: "Falling snow, glowing eyes, and a deep blue falloff — one of the most downloaded pieces this week.",
  },
  {
    slug: "chrome-bloom-portrait",
    title: "Chrome Bloom",
    author: "Mira Volkov",
    date: "2026-11-18",
    image: img("chrome-bloom.jpg"),
    palette: ["#f472b6", "#22d3ee"],
    downloads: 31904,
    likes: 7422,
    clock: "4:42",
    resolution: "1080 × 1920",
    premium: true,
    tags: ["chrome", "liquid", "3d", "metallic", "iridescent"],
    category: "Abstract",
    description: "Iridescent glass ribbons caught mid-twist, recut for phone screens.",
  },
  {
    slug: "anime-rooftop",
    title: "Rooftop Signal",
    author: "Kaito Mori",
    date: "2026-11-24",
    image: img("anime-hero.jpg"),
    palette: ["#06b6d4", "#8b5cf6"],
    downloads: 27610,
    likes: 5910,
    clock: "12:25",
    resolution: "1080 × 1920",
    premium: true,
    live: true,
    depth: true,
    tags: ["anime", "neon", "rain", "city", "original illustration"],
    category: "Anime",
    description: "An original rooftop scene drawn for Nexora — rain, neon and a single cyan eye-light.",
  },
  {
    slug: "car-night-run",
    title: "Night Run",
    author: "Kaito Mori",
    date: "2026-11-23",
    image: img("car-night.jpg"),
    palette: ["#a855f7", "#0ea5e9"],
    downloads: 25330,
    likes: 4880,
    clock: "8:12",
    resolution: "1080 × 1920",
    premium: true,
    live: true,
    tags: ["cars", "night", "neon", "street", "cinematic"],
    category: "Cars",
    description: "An original silhouette car on wet asphalt. No badges, no brands — just light.",
  },
  {
    slug: "depth-veil",
    title: "Depth Veil",
    author: "Nexora Lab",
    date: "2026-11-22",
    image: img("depth-veil.jpg"),
    palette: ["#8b5cf6", "#38bdf8"],
    downloads: 16240,
    likes: 3010,
    clock: "9:41",
    resolution: "1080 × 1920",
    premium: false,
    depth: true,
    spatial: true,
    tags: ["3d", "depth effect", "glass", "abstract", "spatial"],
    category: "3D Spatial",
    description: "The clock slides behind the glass stack — Nexora's reference depth scene.",
  },
];

/* ----------------------------- generative art ------------------------------ */

const gen = (
  slug: string,
  title: string,
  art: ArtVariant,
  palette: [string, string],
  category: string,
  tags: string[],
  clock: string,
  extra: Partial<Item> = {},
): Item => ({
  slug,
  title,
  author: "Nexora Lab",
  date: "2026-11-20",
  art,
  palette,
  downloads: 9000 + Math.round(palette[0].slice(1, 3) === "ff" ? 4200 : 3100),
  likes: 2100 + slug.length * 37,
  clock,
  resolution: "1440 × 3200",
  premium: false,
  tags,
  category,
  description: `${title} is generated from a seeded gradient mesh and exported losslessly for phone screens.`,
  ...extra,
});

const generativeItems: Item[] = [
  gen("eventide-mesh", "Eventide Mesh", "mesh", ["#8b5cf6", "#2563eb"], "Generative", ["mesh", "gradient", "generative", "new"], "10:10", { live: true, premium: true }),
  gen("solar-haze", "Solar Haze", "bloom", ["#fb7185", "#f59e0b"], "Generative", ["warm", "haze", "generative", "bloom"], "6:06"),
  gen("prism-fold", "Prism Fold", "lines", ["#38bdf8", "#a78bfa"], "Generative", ["prism", "lines", "optical", "generative"], "3:03", { premium: true, live: true }),
  gen("deep-current", "Deep Current", "orb", ["#0ea5e9", "#0f766e"], "Generative", ["ocean", "teal", "calm", "generative"], "7:24", { live: true, depth: true }),
  gen("violet-tide", "Violet Tide", "mesh", ["#7c3aed", "#db2777"], "Generative", ["violet", "tide", "gradient", "generative"], "1:57"),
  gen("electric-fog", "Electric Fog", "mesh", ["#0ea5e9", "#22d3ee"], "Generative", ["fog", "cyan", "minimal", "generative"], "11:11", { community: true }),
  gen("amber-circuit", "Amber Circuit", "lines", ["#f59e0b", "#ef4444"], "Generative", ["amber", "circuit", "warm", "generative"], "5:20", { premium: true }),
  gen("midnight-bloom", "Midnight Bloom", "bloom", ["#6366f1", "#ec4899"], "Generative", ["bloom", "midnight", "dark", "generative"], "12:00", { community: true }),
  gen("cyan-fold", "Cyan Fold", "lines", ["#06b6d4", "#3b82f6"], "Generative", ["cyan", "fold", "blue", "generative"], "9:41"),
  gen("emerald-drift", "Emerald Drift", "mesh", ["#10b981", "#0ea5e9"], "Generative", ["emerald", "drift", "nature", "generative"], "4:04"),
  gen("rose-nebula", "Rose Nebula", "orb", ["#f43f5e", "#8b5cf6"], "Generative", ["rose", "nebula", "space", "generative"], "2:22", { live: true }),
  gen("slate-halo", "Slate Halo", "bloom", ["#94a3b8", "#38bdf8"], "Generative", ["slate", "halo", "minimal", "generative"], "8:08"),
  gen("cobalt-ripple", "Cobalt Ripple", "mesh", ["#2563eb", "#06b6d4"], "Generative", ["cobalt", "ripple", "water", "generative"], "6:45", { community: true }),
  gen("pearl-orb", "Pearl Orb", "orb", ["#e5e7eb", "#a78bfa"], "Generative", ["pearl", "orb", "minimal", "generative"], "10:01", { premium: true, depth: true }),
];

/* ------------------------------- desktop art ------------------------------- */

const desktopFiles: Array<[string, string, string, string, string[]]> = [
  ["aurora-veil", "Aurora Veil", "Nexora Studio", "8K", ["aurora", "mountains", "night", "cinematic"]],
  ["indigo-nebula", "Indigo Nebula", "Deep Field Lab", "8K", ["nebula", "space", "stars", "teal"]],
  ["neon-rain", "Neon Rain", "Kaito Mori", "5K", ["city", "night", "rain", "cyberpunk"]],
  ["dunes-dusk", "Dunes at Dusk", "Atelier Nord", "4K", ["desert", "dunes", "minimal", "warm"]],
  ["liquid-copper", "Liquid Copper", "Mira Volkov", "4K", ["metal", "copper", "waves", "warm"]],
  ["wire-horizon", "Wire Horizon", "Nexora Studio", "4K", ["retro", "grid", "neon", "horizon"]],
  ["obsidian-silk", "Obsidian Silk", "Atelier Nord", "5K", ["dark", "silk", "texture", "elegant"]],
  ["parallax-alpine", "Alpine Drift", "Deep Field Lab", "8K", ["mountains", "forest", "fog", "blue hour"]],
  ["parallax-coast", "Coastline Fog", "Deep Field Lab", "8K", ["ocean", "cliffs", "fog", "dusk"]],
  ["parallax-canyon", "Canyon Current", "Nexora Studio", "8K", ["canyon", "river", "aerial", "twilight"]],
  ["effects-bloom", "Prism Bloom", "Mira Volkov", "5K", ["prism", "bloom", "light", "abstract"]],
  ["dunes-dusk", "Desert Line", "Atelier Nord", "4K", ["desert", "minimal", "horizon", "warm"]],
];

const desktopItems: Item[] = desktopFiles.map(([file, title, author, res, tags], i) => ({
  slug: `desktop-${file}${i === 11 ? "-2" : ""}`,
  title,
  author,
  date: "2026-11-21",
  image: img(`${file}.jpg`),
  palette: ["#8b5cf6", "#38bdf8"],
  downloads: 12000 + i * 1370,
  likes: 2400 + i * 210,
  clock: "9:41",
  resolution: `${res} desktop`,
  premium: i % 3 === 0,
  desktop: true,
  live: i % 4 === 0,
  profile: i % 5 === 1,
  community: i % 6 === 2,
  tags: [...tags, "desktop"],
  category: "Desktop",
  description: `${title} in ${res}, cropped for 16:9, 21:9 and ultrawide.`,
}));

export const items: Item[] = [...portraitPhotos, ...generativeItems, ...desktopItems];

export const phoneItems = items.filter((i) => !i.desktop);
export const desktopItemsOnly = items.filter((i) => i.desktop);

export const getItem = (slug: string) => items.find((i) => i.slug === slug);

/* -------------------------------- designers -------------------------------- */

export const designers: Designer[] = [
  {
    slug: "nexora-studio",
    name: "Nexora Studio",
    handle: "@nexora",
    downloads: 74400,
    verified: true,
    avatar: img("aurora-veil.jpg"),
    bio: "The in-house studio. Cinematic landscapes and live scenes, released every Friday.",
  },
  {
    slug: "mira-volkov",
    name: "Mira Volkov",
    handle: "@miravolkov",
    downloads: 71100,
    verified: true,
    avatar: img("chrome-bloom.jpg"),
    bio: "Materials, chrome and iridescent glass. Sculptural abstract work.",
  },
  {
    slug: "deep-field-lab",
    name: "Deep Field Lab",
    handle: "@deepfield",
    downloads: 40900,
    verified: true,
    avatar: img("indigo-nebula.jpg"),
    bio: "Space, wildlife and long-exposure landscapes rendered at 8K.",
  },
  {
    slug: "kaito-mori",
    name: "Kaito Mori",
    handle: "@kaitomori",
    downloads: 32800,
    verified: true,
    avatar: img("anime-hero.jpg"),
    bio: "Original illustration and neon city scenes. Rain is mandatory.",
  },
  {
    slug: "atelier-nord",
    name: "Atelier Nord",
    handle: "@ateliernord",
    downloads: 28600,
    verified: false,
    avatar: img("dunes-dusk.jpg"),
    bio: "Quiet surfaces, warm light and portraits with room to breathe.",
  },
];

export const getDesigner = (slug: string) => designers.find((d) => d.slug === slug);

/* --------------------------------- sections -------------------------------- */

export type SectionLayout = "phone" | "desktop" | "profile" | "pair";

export interface SectionConfig {
  slug: string;
  title: string;
  blurb: string;
  layout: SectionLayout;
  items: Item[];
  chips: string[];
  emptyNote?: string;
}

const tagPool = (list: Item[]) => {
  const counts = new Map<string, number>();
  list.forEach((i) => i.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
  return [...counts.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 14)
    .map(([t]) => t.replace(/\b\w/g, (c) => c.toUpperCase()));
};

const live = phoneItems.filter((i) => i.live);
const pets = items.filter((i) => i.pet);
const community = items.filter((i) => i.community);

export const sections: Record<string, SectionConfig> = {
  hot: {
    slug: "hot",
    title: "Regular Wallpapers",
    blurb:
      "Still wallpapers for iPhone and Android, cut to the right size and free to download. New designs added daily.",
    layout: "phone",
    items: phoneItems,
    chips: tagPool(phoneItems),
  },
  "live-wallpapers": {
    slug: "live-wallpapers",
    title: "Live Wallpapers",
    blurb:
      "Download free 4K live wallpapers and animated backgrounds for iPhone and Android. New designs added daily.",
    layout: "phone",
    items: live,
    chips: tagPool(live),
  },
  "double-wallpapers": {
    slug: "double-wallpapers",
    title: "Double Wallpapers",
    blurb: "Two scenes stacked into one screen — a different mood above and below the lock-screen clock.",
    layout: "pair",
    items: phoneItems.filter((_, i) => i % 3 === 0),
    chips: ["New", "Dark", "Split", "Minimal", "Gradient"],
  },
  "matching-wallpapers": {
    slug: "matching-wallpapers",
    title: "Matching Wallpapers",
    blurb: "One for you, one for your best friend or partner. Pairs designed to sit side by side.",
    layout: "pair",
    items: phoneItems.filter((_, i) => i % 2 === 0),
    chips: ["Pairs", "Friends", "Couples", "New"],
  },
  "desktop-wallpapers": {
    slug: "desktop-wallpapers",
    title: "Desktop Wallpapers",
    blurb: "4K, 5K and 8K wallpapers cropped for 16:9, 21:9 and ultrawide monitors.",
    layout: "desktop",
    items: desktopItemsOnly,
    chips: tagPool(desktopItemsOnly),
  },
  "duo-wallpapers": {
    slug: "duo-wallpapers",
    title: "Duo",
    blurb: "One artwork, two phones. Duo sets share a palette so both screens match without copying each other.",
    layout: "pair",
    items: phoneItems.filter((_, i) => i % 4 === 1),
    chips: ["Duo", "Palette", "New"],
  },
  "profile-pictures": {
    slug: "profile-pictures",
    title: "Profile Pictures",
    blurb: "Square crops made for avatars — safe-centred so nothing important is cut by a circular frame.",
    layout: "profile",
    items: items.filter((i) => i.profile),
    chips: ["Square", "Portrait", "Dark", "Minimal"],
  },
  pets: {
    slug: "pets",
    title: "Pets",
    blurb: "Cats, dogs and wildlife, photographed for lock screens. The most-liked category on Nexora.",
    layout: "phone",
    items: pets,
    chips: ["Cats", "Dogs", "Wildlife", "Portrait"],
  },
  community: {
    slug: "community",
    title: "Community",
    blurb: "Uploads from the community, reviewed before they go live. Anyone can submit a wallpaper.",
    layout: "phone",
    items: community,
    chips: ["New", "Community", "Generative", "Dark"],
  },
  wallpapers: {
    slug: "wallpapers",
    title: "All Wallpapers",
    blurb: "Every wallpaper tag on Nexora in one grid. Filter by tag, sort by downloads, and keep what you like.",
    layout: "phone",
    items: items,
    chips: tagPool(items),
  },
  "3d-spatial": {
    slug: "3d-spatial",
    title: "3D Spatial",
    blurb: "Pictures with real depth, made for the lock screen. The clock sits behind the subject.",
    layout: "phone",
    items: items.filter((i) => i.spatial || i.depth),
    chips: ["Depth effect", "Spatial", "Glass", "Abstract"],
  },
};

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "Regular", href: "/hot" },
  { label: "Live", href: "/live-wallpapers" },
  { label: "Double", href: "/double-wallpapers" },
  { label: "Matching", href: "/matching-wallpapers" },
  { label: "Desktop", href: "/desktop-wallpapers" },
  { label: "Duo", href: "/duo-wallpapers" },
  { label: "Profile pictures", href: "/profile-pictures" },
  { label: "Pets", href: "/pets" },
  { label: "Community", href: "/community" },
  { label: "AI Upscale", href: "/image-upscale" },
  { label: "AI Expand", href: "/outpaint" },
];

export const popularCategories = [
  { label: "Open World", href: "/wallpapers?tag=Neon" },
  { label: "Pets", href: "/pets" },
  { label: "Anime", href: "/wallpapers?tag=Anime" },
  { label: "3D Spatial", href: "/3d-spatial" },
  { label: "Minimal", href: "/wallpapers?tag=Minimal" },
];

export const popularSearches = [
  "4k wallpaper",
  "live wallpaper",
  "aesthetic",
  "dark",
  "anime",
  "minimal",
  "space",
  "pets",
  "desktop",
  "generative",
  "chrome",
  "cinematic",
  "cars",
  "gradient",
  "3d",
  "nature",
];

export const faqs = [
  {
    q: "What resolution are the wallpapers?",
    a: "Phone wallpapers are exported at 1080 × 1920 and up, with many pieces available at 4K. Desktop pieces are cropped for 16:9, 21:9 and ultrawide.",
  },
  {
    q: "Do they work on iPhone and Android?",
    a: "Yes. Every piece ships with iPhone and Android crops, including safe areas for the clock and widgets.",
  },
  {
    q: "Are the wallpapers free?",
    a: "Yes. Every wallpaper downloads free, straight from its page — no account, no app and nothing to unlock.",
  },
  {
    q: "How do I set a wallpaper?",
    a: "Open a wallpaper, hit Download, then open your phone's wallpaper settings and pick the file from Photos. On a computer, save it and set it as your desktop background. Nothing needs an app.",
  },
  {
    q: "Can I use the site on my phone?",
    a: "NEXORA is built phone-first: every page, gallery, filter and download works in mobile Safari and Chrome, and you can add it to your home screen from the browser menu.",
  },
];

/* --------------------------------- helpers --------------------------------- */

export type SortKey = "best" | "new" | "downloads" | "az";

export const sortOptions: Array<{ key: SortKey; label: string }> = [
  { key: "best", label: "Best" },
  { key: "new", label: "Newest" },
  { key: "downloads", label: "Most downloaded" },
  { key: "az", label: "A–Z" },
];

export function sortItems(list: Item[], key: SortKey) {
  const copy = [...list];
  switch (key) {
    case "new":
      return copy.sort((a, b) => b.date.localeCompare(a.date));
    case "downloads":
      return copy.sort((a, b) => b.downloads - a.downloads);
    case "az":
      return copy.sort((a, b) => a.title.localeCompare(b.title));
    default:
      return copy.sort((a, b) => b.likes + b.downloads / 10 - (a.likes + a.downloads / 10));
  }
}

export function searchItems(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return items.filter(
    (i) =>
      i.title.toLowerCase().includes(q) ||
      i.author.toLowerCase().includes(q) ||
      i.category.toLowerCase().includes(q) ||
      i.tags.some((t) => t.includes(q)),
  );
}

export const formatCount = (n: number) =>
  n >= 1000 ? `${(n / 1000).toFixed(n >= 10000 ? 0 : 1)}K` : `${n}`;

export const formatLong = (n: number) => n.toLocaleString("en-US");

export const relatedItems = (item: Item, limit = 6) =>
  items
    .filter((i) => i.slug !== item.slug && (i.category === item.category || i.tags.some((t) => item.tags.includes(t))))
    .slice(0, limit);

export const byAuthor = (author: string, exclude?: string) =>
  items.filter((i) => i.author === author && i.slug !== exclude);

export const topThisWeek = [...items].sort((a, b) => b.downloads - a.downloads).slice(0, 6);
