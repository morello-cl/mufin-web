"use client";

import { Section, Reveal } from "@/components/site/section";
import { ShieldCheck, Lock, Server, KeyRound, FileCheck2 } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "PCI en proceso",
    desc: "Avanzamos en la certificación PCI DSS para procesamiento seguro de medios de pago.",
    tag: "En proceso",
  },
  {
    icon: KeyRound,
    title: "Camino a PSP",
    desc: "Preparando habilitación como Payment Service Provider bajo marco regulatorio formal.",
    tag: "Roadmap",
  },
  {
    icon: Lock,
    title: "Integraciones seguras",
    desc: "TLS extremo a extremo, tokenización y mejores prácticas en cada integración con redes de pago.",
  },
  {
    icon: Server,
    title: "Arquitectura cloud",
    desc: "Aislamiento por servicio, secretos gestionados, observabilidad y respaldo continuo.",
  },
];

export function Security() {
  return (
    <Section
      id="seguridad"
      eyebrow="Seguridad & cumplimiento"
      title={
        <>
          Empresa <span className="text-gradient-brand">seria y preparada</span>{" "}
          para crecer en el mundo financiero.
        </>
      }
      subtitle="Construimos sobre estándares reconocidos del sector pagos. Seguridad por diseño y un roadmap claro hacia certificaciones formales."
    >
      <div className="grid gap-4 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.06}>
            <div className="group relative flex h-full gap-4 rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur transition-colors hover:border-foreground/20">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/20">
                <it.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-semibold">{it.title}</h3>
                  {it.tag && (
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">
                      {it.tag}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-muted-foreground">{it.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.3}>
        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card/30 p-6 backdrop-blur md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <FileCheck2 className="h-5 w-5 text-accent" />
            <p className="text-sm text-foreground/85">
              Documentación de seguridad y arquitectura disponible bajo NDA para
              partners y adquirentes.
            </p>
          </div>
          <a
            href="mailto:contacto@mufin.cl?subject=Solicitud%20de%20documentaci%C3%B3n%20de%20seguridad"
            className="text-sm font-medium text-accent hover:text-foreground"
          >
            Solicitar documentación →
          </a>
        </div>
      </Reveal>
    </Section>
  );
}
