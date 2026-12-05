import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import {
  SITE_URL,
  jsonLd,
  organizationSchema,
  pageMetadata,
  websiteSchema,
} from "@/lib/seo";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const homeMetadata = pageMetadata(
  "mufin | Pagos, POS y gestión de estacionamientos en Chile",
  "Conoce DTEx® para pagos, POS Android y boleta electrónica, y ParkingCash® para gestión y recaudación de estacionamientos urbanos en Chile.",
  "/",
);

export const metadata: Metadata = {
  ...homeMetadata,
  metadataBase: new URL(SITE_URL),
  title: {
    default: homeMetadata.title,
    template: "%s · mufin",
  },
  applicationName: "mufin",
  category: "technology",
  manifest: "/manifest.webmanifest",
  authors: [{ name: "MUFIN SpA", url: SITE_URL }],
  creator: "MUFIN SpA",
  publisher: "MUFIN SpA",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/brand/mufin-mark-square-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/mufin-mark-square-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  // Verification placeholders — rellenar con tokens reales cuando se den de alta:
  // verification: {
  //   google: "google-site-verification-token-here",
  //   other: { "msvalidate.01": "bing-token-here" },
  // },
  other: {
    "format-detection": "telephone=no",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#1a0d2e" },
    { media: "(prefers-color-scheme: light)", color: "#1a0d2e" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${mono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(organizationSchema)}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(websiteSchema)}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
