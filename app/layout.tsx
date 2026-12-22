import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Foreignscales — Henry",
  description:
    "Packages, scripts, prompts, and how-to guides for builders. Portfolio of Henry, @Foreignscales.",
  authors: [{ name: "Henry", url: "https://x.com/foreignscales" }],
  icons: { icon: "/media/crest-gold-mask.png" },
};

export const viewport: Viewport = {
  themeColor: "#111317",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Henry",
  alternateName: ["Foreignscales", "@Foreignscales"],
  description: "AI builder, visual director, and trading-systems creator.",
  url: "https://x.com/foreignscales",
  sameAs: [
    "https://x.com/foreignscales",
    "https://github.com/Foreignscales",
    "https://github.com/Foreignscales/grok-bot-trading-desk",
  ],
  jobTitle: "AI builder, visual director, and trading-systems creator",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
