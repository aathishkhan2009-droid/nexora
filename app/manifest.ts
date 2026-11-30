import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NEXORA — 4K Wallpapers & Live Backgrounds",
    short_name: "NEXORA",
    description:
      "Download free 4K wallpapers, live wallpapers, matching sets and desktop backgrounds. Original artwork for iPhone, Android and desktop.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#05050a",
    theme_color: "#05050a",
    categories: ["photo", "lifestyle", "entertainment"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Live wallpapers", url: "/live-wallpapers" },
      { name: "Desktop wallpapers", url: "/desktop-wallpapers" },
      { name: "Pets", url: "/pets" },
    ],
  };
}
