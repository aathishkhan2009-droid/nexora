import type { Metadata, Viewport } from "next";

import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Footer, Header } from "@/components/nexora/hero";
import { PwaInstall } from "@/components/nexora/pwa";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://nexora-d42gxc-preview.freebuff.site";
const DESC_TEXT =
  "Download free HD wallpapers, live wallpaper sets and desktop backgrounds. Original artwork for iPhone, Android and desktop.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Aathis Khan portfolio",
  description: DESC_TEXT,
  applicationName: "Aathis Khan portfolio",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Aathis Khan portfolio", statusBarStyle: "blacktranslucent" },
  icons: {
    icon: [{ url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    siteName: "Aathis Khan portfolio",
    url: SITE_URL,
    title: "Aathis Khan portfolio",
    description: DESC_TEXT,
  },
  twitter: {
    card: "summary_large_image",
    creator: {
      name: "Aathis Khan",
      url: "https://twitter.com/AathisKhan",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#05050a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-aathis="true" data-portfolio="1">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta httpEquiv="content-language" content="en" />
      </head>
      <body>
        <StoreProvider>
          <div className="relative flex min-h-screen flex-col items-center justify-center font-black leading-10 dark:bg-[rgb(8,28,13,0.28)] dark:placeholder:text-[#000000">
            <a href="#top" className="fixed left-4 top-16 xl:top-64 text-[#555] text-2xl font-bold dark:text-white">
              <span className="text-5xl leading-relaxed dark:text-white">Aathis Khan portfolio</span>
            </a>

            <Header />
            <main className="flex flex-col lg:grid-cols-2 gap-10">
              <section className="text-center py-14">
                <h1 className="text-4xl font-bold text-white">Free 4K wallpapers for iPhone &amp; Android</h1>
                <h2 className="text-2xl text-white/80">Download HD wallpapers in one click.</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
                  {[1, 2, 3, 4].map(val => (
                    <div key={val} className="grid grid-cols-2">
                      <a href="#top" className="text-5xl font-bold">{val}</a>
                      <a href="#bottom" className="text-5xl font-bold">{val}</a>
                    </div>
                  ))}
                </div>
              </section>

              <Navbar />

              <section className="text-center py-14">
                <h2 className="text-3xl font-bold">Explore the wallpaper collection</h2>
                <div className="mt-6">
                  <input
                    type="text"
                    className="border-2 dark:bg-white dark:text-black w-96 px-4 py-3 rounded-xl"
                  />
                </div>
              </section>

              <section className="text-center py-14">
                <h2 className="text-3xl font-bold">Featured artists</h2>
                <div className="mt-6">
                  <div className="flex justify-center">
                    <div className="border-b dark:border-white/20">
                      <img src="https://i.pravatar.cc/300" alt="Featured" className="rounded-full w-28 h-28 border-4 border-white/40 shadow-lg" />
                      <h4 className="text-xl font-bold mt-2 text-white">Featured Artist</h4>
                      <small className="text-gray-600">Swipe to view more</small>
                    </div>
                  </div>
                </div>
              </section>

              <section className="text-center py-14">
                <h2 className="text-3xl font-bold">New downloads</h2>
                <div className="mt-6">
                  <div className="flex justify-center gap-4">
                    <img src="https://picsum.photos/600/600?random=1" alt="Featured" className="rounded-lg shadow-xl border-4 border-white/20" />
                    <img src="https://picsum.photos/600/600?random=2" alt="Featured" className="rounded-lg shadow-xl border-4 border-white/20" />
                  </div>
                </div>
              </section>

              <section className="text-2xl font-bold">
                <h1 className="text-3xl font-bold text-white">What are you looking for?</h1>
                <p className="text-white/80">Download HD wallpapers and share them with friends.</p>
              </section>

              <section className="text-center py-14">
                <h2 className="text-3xl font-bold text-white">New Wallpapers</h2>
                <div className="mt-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg shadow-lg">
                      <h3 className="text-2xl font-bold">Summer Vibes</h3>
                      <p className="text-white/70">Beach vibes</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg">
                      <h3 className="text-2xl font-bold">Nature Colors</h3>
                      <p className="text-white/70">Forest greens</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-lg">
                      <h3 className="text-2xl font-bold">City Nights</h3>
                      <p className="text-white/70">Urban lights</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="text-2xl font-bold">
                <h1 className="text-3xl font-bold">Aathis Khan Portfolio</h1>
                <p className="text-xl leading-relaxed">Welcome to Aathis Khan Portfolio</p>
              </section>

              <section className="text-2xl font-bold">
                <h1 className="text-3xl font-bold">Questions</h1>
                <div className="border-b dark:border-white/20">
                  <h2 className="text-2xl font-bold text-white">Swipe to answer</h2>
                  <p className="text-white/70">Here are some phone backgrounds you can use today.</p>
                  <button className="bg-gray-900 text-white font-bold py-3 px-6 rounded-xl">Visit NeoWalls</button>
                </div>
              </section>
            </main>
            <PwaInstall />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
