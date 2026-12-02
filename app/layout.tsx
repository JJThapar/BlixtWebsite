import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Fascinate } from "next/font/google";
import "./globals.css";

// Main text font (free, from Fontshare)
const cabinet = localFont({
  variable: "--font-cabinet",
  display: "swap",
  src: [
    { path: "./fonts/CabinetGrotesk-300.woff2", weight: "300" },
    { path: "./fonts/CabinetGrotesk-400.woff2", weight: "400" },
    { path: "./fonts/CabinetGrotesk-500.woff2", weight: "500" },
    { path: "./fonts/CabinetGrotesk-700.woff2", weight: "700" },
    { path: "./fonts/CabinetGrotesk-800.woff2", weight: "800" },
    { path: "./fonts/CabinetGrotesk-900.woff2", weight: "900" },
  ],
});

// Small uppercase labels (free, from Fontshare)
const clash = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [{ path: "./fonts/ClashDisplay-600.woff2", weight: "600" }],
});

// Decorative accent words (free, Google Fonts)
const fancy = Fascinate({
  variable: "--font-fancy",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Your Brand | Tagline goes here",
  description: "A short description of your business for search engines.",
};

export const viewport: Viewport = {
  themeColor: "#121414",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cabinet.variable} ${clash.variable} ${fancy.variable}`}>
      <body>{children}</body>
    </html>
  );
}
