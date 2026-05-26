"use client";

import { Section, Reveal } from "@/components/site/section";
import { Smartphone, Map, BarChart3, Users } from "lucide-react";

const capabilities = [
  { icon: Map, title: "Operación urbana", desc: "Gestión de calles, zonas y reglas de cobro por municipio." },
  { icon: Smartphone, title: "App de operadores", desc: "Fiscalización en terreno con captura georreferenciada." },
  { icon: BarChart3, title: "Dashboard municipal", desc: "Recaudación, ocupación y reportería en tiempo real." },
  { icon: Users, title: "Experiencia ciudadana", desc: "Pago digital y consulta sin necesidad de papel." },
];

export function SmartCity() {
  return (
    <Section
      id="smart-city"
      eyebrow="Smart City"
      title={
        <>
          Tecnología aplicada a la{" "}
          <span className="text-gradient-brand">administración urbana</span>.
        </>
      }
      subtitle="ParkingCash® digitaliza la operación de estacionamientos urbanos: fiscalización, recaudación y reportería sobre una sola plataforma."
    >
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <CityVisual />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.06}>
              <div className="rounded-xl border border-border/70 bg-card/40 p-5 backdrop-blur">
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/40 text-foreground ring-1 ring-secondary/60">
                  <c.icon className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold">{c.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function CityVisual() {
  return (
    <div className="ring-glow relative overflow-hidden rounded-3xl border border-border/70 bg-card/30 p-6 backdrop-blur">
      <svg viewBox="0 0 600 360" className="h-auto w-full" role="img" aria-label="Mapa urbano">
        <defs>
          <linearGradient id="city-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.22 0.04 285)" />
            <stop offset="100%" stopColor="oklch(0.16 0.03 285)" />
          </linearGradient>
        </defs>
        <rect width="600" height="360" rx="14" fill="url(#city-bg)" />

        {/* Streets */}
        <g stroke="oklch(1 0 0 / 0.08)" strokeWidth="1">
          {[40, 110, 180, 250, 320].map((y) => (
            <line key={`h${y}`} x1="20" y1={y} x2="580" y2={y} />
          ))}
          {[60, 160, 260, 360, 460, 560].map((x) => (
            <line key={`v${x}`} x1={x} y1="20" y2="340" x2={x} />
          ))}
        </g>

        {/* Parking zones (rectangles) */}
        <g>
          <ParkingBlock x={80} y={60} occupancy={0.7} />
          <ParkingBlock x={200} y={130} occupancy={0.4} />
          <ParkingBlock x={320} y={70} occupancy={0.9} />
          <ParkingBlock x={420} y={200} occupancy={0.55} />
          <ParkingBlock x={120} y={230} occupancy={0.3} />
        </g>

        {/* Operator pins */}
        <g>
          <Pin x={240} y={90} />
          <Pin x={460} y={150} />
          <Pin x={180} y={280} />
        </g>

        {/* Mini-dashboard floating */}
        <g transform="translate(380 30)">
          <rect width="200" height="92" rx="10" fill="oklch(0.18 0.03 285 / 0.85)" stroke="oklch(1 0 0 / 0.15)" />
          <text x="14" y="22" fill="oklch(0.99 0.005 285)" fontFamily="Inter" fontSize="11" fontWeight="600">
            Ocupación en vivo
          </text>
          <text x="14" y="44" fill="oklch(0.74 0.18 55)" fontFamily="JetBrains Mono" fontSize="22" fontWeight="700">
            68%
          </text>
          <rect x="14" y="56" width="172" height="6" rx="3" fill="oklch(1 0 0 / 0.1)" />
          <rect x="14" y="56" width="117" height="6" rx="3" fill="oklch(0.74 0.18 55)" />
          <text x="14" y="80" fill="oklch(0.7 0.02 285)" fontFamily="Inter" fontSize="10">
            342 vehículos · 12 operadores
          </text>
        </g>
      </svg>
    </div>
  );
}

function ParkingBlock({ x, y, occupancy }: { x: number; y: number; occupancy: number }) {
  const color =
    occupancy > 0.8
      ? "oklch(0.68 0.21 22 / 0.55)"
      : occupancy > 0.5
        ? "oklch(0.74 0.18 55 / 0.55)"
        : "oklch(0.56 0.25 305 / 0.55)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="70" height="30" rx="4" fill={color} stroke="oklch(1 0 0 / 0.18)" />
      <text x="35" y="20" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="11" fill="oklch(0.99 0.005 285)" fontWeight="700">
        P
      </text>
    </g>
  );
}

function Pin({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="12" fill="oklch(0.74 0.18 55 / 0.18)">
        <animate attributeName="r" from="6" to="16" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle r="5" fill="oklch(0.78 0.18 55)" stroke="oklch(0.99 0.005 285)" strokeWidth="1.5" />
    </g>
  );
}
