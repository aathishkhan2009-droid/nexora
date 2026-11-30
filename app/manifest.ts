import type { ManifestMetaData } from "next";

export default function manifest(): ManifestMetaData {
  return {
    name: "Aathis Khan portfolio",
    short_name: "Aathis",
    description:
      "Download free HD wallpapers, live wallpaper sets and desktop backgrounds. Original artwork for iPhone, Android and desktop.",
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#05050a",
    theme_color: "#05050a",
    categories: ["photography", "landscape", "portrait"],
    icons: [
      { src: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/android-chrome-maskable-512x512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Live wallpapers", url: "/live-wallpapers" },
      { name: "Desktop wallpapers", url: "/desktop-wallpapers" },
      { name: "Pets", url: "/pets" },
    ],
  };
}
