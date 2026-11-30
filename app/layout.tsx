import type { Metadata, Viewport } from "next";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Footer, Header } from "@/components/nexora/chrome";
import { PwaInstall } from "@/components/nexora/pwa";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexora-d42gxc-preview.freebuff.site";
const DESCRIPTION =
  "Download free 4K wallpapers, live wallpapers, matching sets and desktop backgrounds. Original artwork for iPhone, Android and desktop.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "NEXORA — Free 4K Wallpapers & Live Backgrounds",
  description: DESCRIPTION,
  applicationName: "NEXORA",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "NEXORA", statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "NEXORA",
    url: SITE_URL,
    title: "NEXORA — Free 4K Wallpapers & Live Backgrounds",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "NEXORA — Free 4K Wallpapers & Live Backgrounds",
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#05050a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-accent="violet">
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <div className="relative flex min-h-screen flex-col bg-[#05050a]">
            <div
              aria-hidden
              className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(120%_70%_at_50%_-10%,rgba(88,28,135,0.28),transparent_60%),radial-gradient(80%_60%_at_100%_0%,rgba(14,165,233,0.12),transparent_55%)]"
            />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <PwaInstall />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
