import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE } from "@/lib/constants";

// Self-hosted variable fonts (Manrope + Sora) so builds work offline.
const manrope = localFont({ src: "../fonts/manrope.woff2", variable: "--font-manrope", display: "swap", weight: "200 800" });
const sora = localFont({ src: "../fonts/sora.woff2", variable: "--font-sora", display: "swap", weight: "100 800" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  openGraph: { title: SITE.title, description: SITE.description, url: SITE.url, siteName: SITE.name, type: "website", locale: "en_IN", images: [{ url: "/images/hero/hero.jpg", width: 2000, height: 1500, alt: "VMC machining at Eagle Enterprises, Pune" }] },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#101c2c", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
