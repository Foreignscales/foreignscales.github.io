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

const title = "Foreignscales — Frontier AI, Editorial & Open Builder Studio";
const description =
  "Packages, scripts, prompts, and how-to guides for builders. Frontier AI, editorial essays, and an open builder studio.";

export const metadata: Metadata = {
  metadataBase: new URL("https://foreignscales.github.io"),
  title,
  description,
  authors: [{ name: "Henry", url: "https://x.com/foreignscales" }],
  icons: { icon: "/media/crest-gold-mask.png" },
  openGraph: {
    title,
    description,
    url: "https://foreignscales.github.io",
    siteName: "Foreignscales",
    type: "website",
    images: [
      {
        url: "https://foreignscales.github.io/media/og-card-v2.png",
        width: 1200,
        height: 630,
        alt: "Foreignscales — Frontier AI, Editorial & Open Builder Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://foreignscales.github.io/media/og-card-v2.png"],
  },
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
