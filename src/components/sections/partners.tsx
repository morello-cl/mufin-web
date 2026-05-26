"use client";

import { Section, Reveal } from "@/components/site/section";

const partners = [
  { name: "TUU", node: <PartnerWordmark text="tuu" /> },
  { name: "Haulmer", node: <PartnerWordmark text="haulmer" /> },
  { name: "Kushki", node: <PartnerWordmark text="kushki" /> },
  { name: "Sencillito", node: <PartnerWordmark text="Sencillito®" sub /> },
];

export function Partners() {
  return (
    <Section
      id="partners"
      eyebrow="Ecosistema"
      title={
        <>
          Integrados con{" "}
          <span className="text-gradient-brand">actores relevantes</span> del
          ecosistema de pagos.
        </>
      }
      subtitle="Trabajamos con adquirentes, PSP y redes de recaudación para entregar soluciones que funcionan en el mundo real."
      align="center"
    >
      <Reveal>
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
          {partners.map((p) => (
            <div
              key={p.name}
              className="flex h-24 items-center justify-center rounded-2xl border border-border/70 bg-card/30 backdrop-blur transition-all hover:border-foreground/20 hover:bg-card/50"
              aria-label={`Partner: ${p.name}`}
            >
              {p.node}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <p className="mt-10 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">
          Adquirentes · PSP · Redes de pago · Recaudación
        </p>
      </Reveal>
    </Section>
  );
}

function PartnerWordmark({ text, sub }: { text: string; sub?: boolean }) {
  return (
    <span
      className="select-none font-semibold tracking-tight text-foreground/85 transition-colors group-hover:text-foreground"
      style={{ fontSize: sub ? "1.05rem" : "1.4rem", letterSpacing: "-0.02em" }}
    >
      {text}
    </span>
  );
}
