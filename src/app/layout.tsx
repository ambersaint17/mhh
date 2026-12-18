import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE } from "@/lib/site";
import "./globals.css";

const display = localFont({ src: "../fonts/bricolage.woff2", variable: "--f-display", weight: "200 800", display: "swap" });
const body = localFont({ src: "../fonts/geist.woff2", variable: "--f-body", weight: "100 900", display: "swap" });
const mono = localFont({ src: "../fonts/geist-mono.woff2", variable: "--f-mono", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s | Amber Saint" },
  description: SITE.description,
  applicationName: "Amber Saint",
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: ["Amber Saint", "amber_saint17", "Discord community manager", "Discord server administrator", "Discord bot developer", "project manager", "Discord moderation", "community growth", "Roblox community management", "hire Discord manager"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE.url, siteName: "Amber Saint", title: SITE.title, description: SITE.description, locale: "en_US", images: [{ url: "/og/default.png", width: 1200, height: 630, alt: "Amber Saint, project manager, Discord server admin and bot developer" }] },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: ["/og/default.png"], creator: "@amber_saint17" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-icon.png" },
  manifest: "/manifest.webmanifest",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#060D2A", colorScheme: "dark light" };

const themeScript = `try{var t=localStorage.getItem('theme');if(!t&&matchMedia('(prefers-color-scheme: light)').matches)t='light';if(t)document.documentElement.dataset.theme=t;if(t==='light')document.querySelector('meta[name=theme-color]')?.setAttribute('content','#EEF3FC')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
