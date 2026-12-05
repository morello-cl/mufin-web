"use client";

import * as React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Section, Reveal } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { DTEX_URL, PARKING_CASH_URL } from "@/lib/seo";
import Link from "next/link";

const platforms = [
  {
    name: "DTEx",
    url: DTEX_URL,
    tagline: "Plataforma fintech para comercio",
    description:
      "Procesamiento de pagos, boleta electrónica, recargas y servicios. Diseñada para integrarse con POS Android y operar con múltiples adquirentes.",
    features: [
      "Pagos con tarjeta y QR",
      "Boleta electrónica integrada",
      "Recargas y Punto Sencillito®",
      "Dashboard de comercio en tiempo real",
    ],
    accent: "from-primary to-accent",
    glyph: <DtexGlyph />,
  },
  {
    name: "ParkingCash",
    url: PARKING_CASH_URL,
    tagline: "Smart parking municipal",
    description:
      "Administración, fiscalización y recaudación de estacionamientos urbanos. Operación municipal con app móvil, dashboard y reportería en tiempo real.",
    features: [
      "Administración de calles y zonas",
      "Fiscalización con app de operadores",
      "Recaudación y conciliación",
      "Reportería para municipios",
    ],
    accent: "from-secondary to-primary",
    glyph: <ParkingGlyph />,
  },
];

export function Platforms() {
  return (
    <Section
      id="plataformas"
      eyebrow="Plataformas"
      title={
        <>
          Productos propios para{" "}
          <span className="text-gradient-brand">comercio y ciudades</span>.
        </>
      }
      subtitle="Dos plataformas desarrolladas por mufin, en operación, escalables e integradas con redes de pago y sistemas de administración urbana."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {platforms.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-border/70 bg-card/50 p-8 backdrop-blur transition-all hover:border-foreground/20 hover:bg-card/70 ring-glow">
              <div
                className={`pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl transition-opacity group-hover:opacity-30`}
              />
              <div className="relative">
                <div className="mb-6 flex items-start justify-between">
                  <div>
                    <h3 className="flex items-baseline gap-1 text-3xl font-semibold tracking-tight">
                      {p.name}
                      <span className="text-accent">®</span>
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                  </div>
                  <div className="rounded-xl border border-border/70 bg-background/30 p-3">
                    {p.glyph}
                  </div>
                </div>

                <p className="text-base text-foreground/85">{p.description}</p>

                <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className="text-foreground/80">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button asChild size="sm">
                    <a href={p.url}>
                      Ir a {p.name}®
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link href="#contacto">Solicitar demo</Link>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function DtexGlyph() {
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
      <rect x="5" y="8" width="30" height="20" rx="3" fill="oklch(0.56 0.25 305 / 0.25)" stroke="oklch(0.56 0.25 305 / 0.6)" />
      <rect x="9" y="13" width="14" height="2.5" rx="1" fill="oklch(1 0 0 / 0.45)" />
      <rect x="9" y="18" width="22" height="1.6" rx="0.8" fill="oklch(1 0 0 / 0.2)" />
      <rect x="9" y="21.5" width="18" height="1.6" rx="0.8" fill="oklch(1 0 0 / 0.2)" />
      <rect x="14" y="30" width="12" height="3" rx="1.5" fill="oklch(0.74 0.18 55 / 0.7)" />
    </svg>
  );
}

function ParkingGlyph() {
  return (
    <svg viewBox="0 0 40 40" className="h-10 w-10" aria-hidden="true">
      <circle cx="20" cy="20" r="14" fill="oklch(0.55 0.2 260 / 0.25)" stroke="oklch(0.55 0.2 260 / 0.6)" />
      <text
        x="20"
        y="26"
        textAnchor="middle"
        fontSize="16"
        fontFamily="Inter, ui-sans-serif"
        fontWeight="700"
        fill="oklch(0.99 0.005 285)"
      >
        P
      </text>
    </svg>
  );
}
