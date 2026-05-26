export const SITE_URL = "https://www.mufin.cl";
export const SITE_NAME = "mufin";
export const LEGAL_NAME = "MUFIN SpA";

// Combina Organization + LocalBusiness porque MUFIN tiene dirección física
// (Villarrica). El multi-type es válido en schema.org y ayuda a búsquedas locales.
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: LEGAL_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/brand/mufin-mark-square-512.png`,
    width: 512,
    height: 512,
  },
  image: `${SITE_URL}/og-image.png`,
  description:
    "Empresa tecnológica que desarrolla plataformas fintech y smart city para comercio, pagos y administración urbana.",
  email: "ventas@mufin.cl",
  telephone: "+56971584901",
  taxID: "77.135.262-6",
  vatID: "77.135.262-6",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Pedro de Valdivia 535, Oficina 1",
    addressLocality: "Villarrica",
    addressRegion: "Araucanía",
    addressCountry: "CL",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "ventas@mufin.cl",
      telephone: "+56971584901",
      availableLanguage: ["es"],
    },
    {
      "@type": "ContactPoint",
      contactType: "privacy",
      email: "contacto@mufin.dev",
      availableLanguage: ["es"],
    },
  ],
  sameAs: [
    // TODO: completar cuando estén las redes oficiales
    // "https://www.linkedin.com/company/mufin",
  ],
} as const;

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "es",
  publisher: { "@id": `${SITE_URL}/#organization` },
} as const;

export const dtexSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "DTEx",
  alternateName: "DTEx®",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "FinancialApplication",
  operatingSystem: "Android, Web",
  description:
    "Plataforma fintech para comercio: pagos con tarjeta, boleta electrónica, recargas y servicios. Integración con POS Android y múltiples adquirentes.",
  url: `${SITE_URL}/#plataformas`,
  publisher: { "@id": `${SITE_URL}/#organization` },
  offers: { "@type": "Offer", price: "0", priceCurrency: "CLP" },
} as const;

export const parkingCashSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ParkingCash",
  alternateName: "ParkingCash®",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Android, iOS, Web",
  description:
    "Plataforma de smart parking: administración, fiscalización y recaudación de estacionamientos urbanos para operación municipal.",
  url: `${SITE_URL}/#plataformas`,
  publisher: { "@id": `${SITE_URL}/#organization` },
  offers: { "@type": "Offer", price: "0", priceCurrency: "CLP" },
} as const;

export type BreadcrumbItem = { name: string; url: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

export type ArticleMeta = {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  inLanguage?: string;
};

export function articleSchema(a: ArticleMeta) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    url: a.url,
    datePublished: a.datePublished,
    dateModified: a.dateModified ?? a.datePublished,
    inLanguage: a.inLanguage ?? "es",
    publisher: { "@id": `${SITE_URL}/#organization` },
    author: { "@id": `${SITE_URL}/#organization` },
  };
}

export function jsonLd(schema: object) {
  return {
    __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
  };
}
