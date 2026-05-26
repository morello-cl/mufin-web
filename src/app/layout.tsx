import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import {
  SITE_URL,
  jsonLd,
  organizationSchema,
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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "mufin — Tecnología para pagos, comercio y ciudades inteligentes",
    template: "%s · mufin",
  },
  description:
    "Plataformas fintech y smart city para comercio, pagos y administración urbana. Creadores de DTEx® y ParkingCash®. Infraestructura cloud escalable con integraciones de medios de pago.",
  applicationName: "mufin",
  category: "technology",
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: SITE_URL,
  },
  keywords: [
    "fintech",
    "fintech latam",
    "fintech chile",
    "smart city",
    "smart city latam",
    "smart city chile",
    "smart parking",
    "smart parking latam",
    "medios de pago",
    "medios de pago latam",
    "PSP",
    "Payment Service Provider",
    "pagos con tarjeta",
    "estacionamientos urbanos",
    "parking management",
    "cloud infrastructure",
    "PCI DSS",
    "POS Android",
    "boleta electrónica",
    "administración de estacionamientos",
    "DTEx",
    "ParkingCash",
    "mufin",
  ],
  authors: [{ name: "MUFIN SpA", url: SITE_URL }],
  creator: "MUFIN SpA",
  publisher: "MUFIN SpA",
  openGraph: {
    type: "website",
    locale: "es_CL",
    alternateLocale: ["es", "es_PE", "es_BO", "es_AR", "es_CO", "es_MX"],
    url: SITE_URL,
    siteName: "mufin",
    title: "mufin — Tecnología para pagos, comercio y ciudades inteligentes",
    description:
      "Plataformas fintech y smart city. Infraestructura cloud escalable para comercio, pagos y administración urbana.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "mufin — Tecnología para pagos, comercio y ciudades inteligentes",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "mufin — Tecnología para pagos, comercio y ciudades inteligentes",
    description:
      "Plataformas fintech y smart city para comercio, pagos y administración urbana.",
    images: ["/og-image.png"],
  },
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
