import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "mufin",
    short_name: "mufin",
    description:
      "Plataformas fintech y smart city para comercio, pagos y administración urbana.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d0820",
    theme_color: "#1a0d2e",
    lang: "es",
    icons: [
      {
        src: "/brand/mufin-mark-square-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/mufin-mark-square-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
