"use client";

import { Section, Reveal } from "@/components/site/section";
import { Cloud, Zap, ShieldCheck, GitBranch, Activity, Mail } from "lucide-react";

const stack = [
  { name: "AWS", role: "Compute & storage", node: <AwsLogo /> },
  { name: "DigitalOcean", role: "Edge & infra", node: <DoLogo /> },
  { name: "Ably", role: "Realtime", node: <AblyLogo /> },
  { name: "Migadu", role: "Email infra", node: <MigaduLogo /> },
];

const features = [
  { icon: Cloud, label: "Cloud-native" },
  { icon: Zap, label: "APIs en tiempo real" },
  { icon: Activity, label: "Alta disponibilidad" },
  { icon: ShieldCheck, label: "Seguridad por diseño" },
  { icon: GitBranch, label: "Despliegue continuo" },
  { icon: Mail, label: "Comunicaciones seguras" },
];

export function Infrastructure() {
  return (
    <Section
      id="infraestructura"
      eyebrow="Infraestructura"
      title={
        <>
          <span className="font-mono text-accent">Infrastructure-first</span> company.
        </>
      }
      subtitle="Plataforma cloud escalable, APIs en tiempo real y arquitectura distribuida. Construida sobre proveedores líderes del ecosistema cloud global."
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-7">
          <InfraDiagram />
        </Reveal>

        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-3">
            {stack.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.05}>
                <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/40 p-4 backdrop-blur transition-colors hover:border-foreground/20">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md bg-background/60">
                    {s.node}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{s.name}</p>
                    <p className="text-xs text-muted-foreground">{s.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.25}>
            <ul className="mt-6 grid grid-cols-2 gap-2">
              {features.map((f) => (
                <li
                  key={f.label}
                  className="flex items-center gap-2 rounded-lg border border-border/60 bg-card/30 px-3 py-2 text-xs text-foreground/80"
                >
                  <f.icon className="h-3.5 w-3.5 text-accent" />
                  {f.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function InfraDiagram() {
  return (
    <div className="ring-glow relative rounded-3xl border border-border/70 bg-card/40 p-6 backdrop-blur">
      <svg viewBox="0 0 560 360" className="h-auto w-full" role="img" aria-label="Arquitectura cloud mufin">
        <defs>
          <linearGradient id="line-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="oklch(0.56 0.25 305)" stopOpacity="0.0" />
            <stop offset="50%" stopColor="oklch(0.56 0.25 305)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="oklch(0.74 0.18 55)" stopOpacity="0.0" />
          </linearGradient>
          <linearGradient id="card-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.27 0.04 285)" />
            <stop offset="100%" stopColor="oklch(0.18 0.03 285)" />
          </linearGradient>
        </defs>

        {/* Edges (clients) */}
        <g>
          <Node x={20} y={40} label="POS Android" sub="comercios" />
          <Node x={20} y={160} label="App móvil" sub="operadores / usuarios" />
          <Node x={20} y={280} label="Dashboard" sub="comercio / municipio" />
        </g>

        {/* Center: mufin cloud */}
        <g transform="translate(220 100)">
          <rect width="180" height="160" rx="16" fill="url(#card-grad)" stroke="oklch(0.56 0.25 305 / 0.5)" />
          <text x="90" y="36" textAnchor="middle" fill="oklch(0.99 0.005 285)" fontSize="14" fontWeight="600" fontFamily="Inter">
            mufin cloud
          </text>
          <g fontFamily="JetBrains Mono, ui-monospace" fontSize="10" fill="oklch(0.8 0.02 285)">
            <text x="20" y="62">› api gateway</text>
            <text x="20" y="84">› services · pagos</text>
            <text x="20" y="106">› services · parking</text>
            <text x="20" y="128">› realtime · ably</text>
            <text x="20" y="150">› db · cache · queue</text>
          </g>
        </g>

        {/* Right: integrations */}
        <g>
          <Node x={440} y={40} label="Adquirentes" sub="redes de pago" highlight />
          <Node x={440} y={160} label="PSP & APIs" sub="recargas / boleta" highlight />
          <Node x={440} y={280} label="Municipios" sub="recaudación" highlight />
        </g>

        {/* Connections */}
        <g stroke="url(#line-grad)" strokeWidth="1.5" fill="none">
          <path d="M140 70 C 180 70, 200 130, 220 140" />
          <path d="M140 190 C 180 190, 200 190, 220 190" />
          <path d="M140 310 C 180 310, 200 240, 220 240" />

          <path d="M400 140 C 420 130, 420 70, 440 70" />
          <path d="M400 190 C 420 190, 420 190, 440 190" />
          <path d="M400 240 C 420 240, 420 310, 440 310" />
        </g>

        {/* Floating tags */}
        <g fontFamily="JetBrains Mono, ui-monospace" fontSize="9" fill="oklch(0.74 0.18 55)">
          <text x="178" y="62">tls</text>
          <text x="178" y="184">tls</text>
          <text x="178" y="306">tls</text>
          <text x="406" y="62">webhook</text>
          <text x="406" y="184">rest</text>
          <text x="406" y="306">sftp</text>
        </g>
      </svg>
    </div>
  );
}

function Node({
  x,
  y,
  label,
  sub,
  highlight,
}: {
  x: number;
  y: number;
  label: string;
  sub: string;
  highlight?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect
        width="120"
        height="60"
        rx="10"
        fill="oklch(0.21 0.03 285)"
        stroke={highlight ? "oklch(0.74 0.18 55 / 0.6)" : "oklch(1 0 0 / 0.12)"}
      />
      <text
        x="14"
        y="26"
        fill="oklch(0.985 0.005 285)"
        fontFamily="Inter"
        fontSize="12"
        fontWeight="600"
      >
        {label}
      </text>
      <text x="14" y="44" fill="oklch(0.7 0.02 285)" fontFamily="Inter" fontSize="10">
        {sub}
      </text>
    </g>
  );
}

function AwsLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
      <path
        fill="oklch(0.78 0.16 55)"
        d="M9 14.8c0 .5.1 1 .2 1.4l.7 1.4c0 .2-.1.3-.3.4l-.9.6c-.1 0-.2.1-.3.1-.1 0-.3-.1-.4-.2-.2-.2-.3-.4-.5-.7-.1-.2-.3-.5-.4-.8-1 1.2-2.3 1.7-3.8 1.7-1.1 0-2-.3-2.6-.9C0 17.1-.3 16.3-.3 15.3c0-1.1.4-1.9 1.2-2.6.8-.7 1.8-1 3.2-1 .4 0 .9 0 1.4.1.5.1 1 .2 1.5.3v-1c0-1-.2-1.6-.6-2-.4-.4-1.1-.6-2-.6-.4 0-.9.1-1.3.2-.5.1-.9.3-1.3.5-.2.1-.3.1-.4.1-.1 0-.2 0-.3-.1-.1-.1-.1-.2-.1-.4v-.7c0-.2 0-.3.1-.4.1-.1.2-.2.3-.2.4-.2.9-.4 1.5-.5C2.8 7 3.4 7 4.1 7c1.4 0 2.5.3 3.2 1 .7.7 1 1.7 1 3.1v4.7H9V14.8zm-5.3 2c.4 0 .8-.1 1.3-.2.4-.2.8-.4 1.2-.8.2-.2.4-.5.5-.8.1-.3.1-.7.1-1.1v-.5c-.4-.1-.8-.2-1.2-.2-.4-.1-.8-.1-1.2-.1-.9 0-1.5.2-1.9.5-.4.4-.6.8-.6 1.5 0 .6.2 1.1.5 1.4.3.2.7.3 1.3.3z"
      />
    </svg>
  );
}

function DoLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="none" stroke="oklch(0.7 0.18 240)" strokeWidth="2.5" />
      <rect x="14" y="14" width="6" height="6" fill="oklch(0.7 0.18 240)" />
    </svg>
  );
}

function AblyLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
      <path
        d="M16 5l11 22H5L16 5z"
        fill="none"
        stroke="oklch(0.74 0.18 25)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MigaduLogo() {
  return (
    <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
      <rect x="5" y="9" width="22" height="14" rx="2" fill="none" stroke="oklch(0.78 0.14 160)" strokeWidth="2" />
      <path d="M5 11l11 7 11-7" fill="none" stroke="oklch(0.78 0.14 160)" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}
