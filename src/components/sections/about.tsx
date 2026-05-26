"use client";

import { Code2, Cloud, Network, MapPin } from "lucide-react";
import { Section, Reveal } from "@/components/site/section";

const pillars = [
  {
    icon: Code2,
    title: "Desarrollo interno",
    desc: "Equipo propio construyendo plataformas fintech y smart city desde cero, sin dependencias de terceros.",
  },
  {
    icon: Cloud,
    title: "Tecnología cloud",
    desc: "Infraestructura cloud escalable, alta disponibilidad y arquitectura preparada para crecer.",
  },
  {
    icon: Network,
    title: "Integraciones reales",
    desc: "Conectividad con adquirentes, PSP, redes de pago y proveedores de medios de pago.",
  },
  {
    icon: MapPin,
    title: "Operación en terreno",
    desc: "Despliegue, soporte y operación real. Tecnología que vive en comercios y calles, no solo en slides.",
  },
];

export function About() {
  return (
    <Section
      id="quienes-somos"
      eyebrow="Quiénes somos"
      title={
        <>
          Empresa tecnológica con{" "}
          <span className="text-gradient-brand">desarrollo propio</span> e
          infraestructura escalable.
        </>
      }
      subtitle="mufin construye plataformas que conectan comercio, pagos y ciudades. Combinamos ingeniería cloud, integraciones con redes de pago y operación real en terreno."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.06}>
            <div className="group relative h-full rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur transition-all hover:border-foreground/20 hover:bg-card/60">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/20">
                <p.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
              <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
