import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono, Oswald } from "next/font/google";
import { Grain } from "@/components/chrome/Grain";
import "./globals.css";

/**
 * Typography stack — blueprint section 1.2.
 * Loaded via next/font so they ship as CSS variables consumed by globals.css.
 * Latin-ext is required for Serbian diacritics (š č ć ž đ).
 */
const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "latin-ext"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://posteriumin.com"),
  title: {
    default: "Posterium — Tvoj auto, na tvom zidu",
    template: "%s · Posterium",
  },
  description:
    "Custom automotive posteri po meri tvog automobila. Ručno radimo svaki dizajn — fotografija, retuš, tipografija, štampa.",
  openGraph: {
    title: "Posterium",
    description: "Tvoj auto, na tvom zidu.",
    type: "website",
    locale: "sr_RS",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/og/posterium-og.jpg",
        width: 1200,
        height: 630,
        alt: "Posterium custom automotive poster",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Posterium",
    description: "Tvoj auto, na tvom zidu.",
    images: ["/og/posterium-og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fff5ea" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1013" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="sr"
      className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable} ${oswald.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <Grain />
      </body>
    </html>
  );
}
