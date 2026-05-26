"use client";

import * as React from "react";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { Section, Reveal } from "@/components/site/section";
import { Store, ParkingMeter, Cpu, BadgeCheck } from "lucide-react";

const stats = [
  { label: "Comercios integrados", to: 1200, suffix: "+", icon: Store },
  { label: "Estacionamientos administrados", to: 35, suffix: "", icon: ParkingMeter },
  { label: "POS Android operando", to: 1500, suffix: "+", icon: Cpu },
  { label: "Transacciones procesadas / mes", to: 850, suffix: "k+", icon: BadgeCheck },
];

const cases = [
  {
    title: "Comercio multi-segmento con DTEx®",
    desc: "Implementación de pagos, boleta electrónica y recargas sobre POS Android en cadenas y comercios independientes.",
    chips: ["DTEx®", "POS Android", "Recargas"],
  },
  {
    title: "Estacionamientos municipales con ParkingCash®",
    desc: "Operación, fiscalización y recaudación de estacionamientos urbanos en municipios del país.",
    chips: ["ParkingCash®", "Fiscalización", "Recaudación"],
  },
  {
    title: "Integración con redes de pago",
    desc: "Conectividad operativa con adquirentes y PSP para flujos de pago end-to-end.",
    chips: ["Adquirentes", "PSP", "APIs"],
  },
];

export function Cases() {
  return (
    <Section
      id="casos"
      eyebrow="Casos reales"
      title={
        <>
          Tecnología en operación{" "}
          <span className="text-gradient-brand">hoy</span>, no en presentaciones.
        </>
      }
      subtitle="Comercios, municipios y operadores ya usan nuestras plataformas en sus flujos críticos."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="rounded-2xl border border-border/70 bg-card/40 p-5 backdrop-blur">
              <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary ring-1 ring-primary/20">
                <s.icon className="h-4 w-4" />
              </div>
              <p className="font-mono text-3xl font-semibold tracking-tight">
                <Counter to={s.to} />
                <span className="text-accent">{s.suffix}</span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {cases.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.07}>
            <article className="group h-full rounded-2xl border border-border/70 bg-card/40 p-6 backdrop-blur transition-colors hover:border-foreground/20 hover:bg-card/60">
              <h3 className="text-base font-semibold">{c.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5 text-[11px] text-foreground/80"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.25}>
        <p className="mt-8 text-center text-xs text-muted-foreground">
          Cifras referenciales. Detalle de cada caso disponible bajo solicitud.
        </p>
      </Reveal>
    </Section>
  );
}

function Counter({ to }: { to: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const [val, setVal] = React.useState(0);

  React.useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, mv, to]);

  return <span ref={ref}>{val.toLocaleString("es-CL")}</span>;
}
