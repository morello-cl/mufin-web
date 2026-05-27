"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-16 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 grid-fade" />
        <div className="absolute left-1/2 top-1/3 -z-10 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.45_0.22_295/0.45),transparent)] blur-2xl" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/40 px-3 py-1 text-xs text-muted-foreground backdrop-blur"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              Fintech · Smart City · Cloud
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05, ease: "easeOut" }}
              className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-[3.75rem]"
            >
              Tecnología para{" "}
              <span className="text-gradient-brand">pagos, comercio</span> y{" "}
              <span className="text-gradient-brand">ciudades inteligentes</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg"
            >
              Desarrollamos plataformas fintech y smart city utilizadas en comercio,
              pagos y administración urbana. Infraestructura cloud, integraciones de
              medios de pago y operación tecnológica en terreno.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button asChild size="lg" className="ring-glow w-full sm:w-auto">
                <Link href="#plataformas">
                  Conoce nuestras plataformas
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="w-full sm:w-auto sm:border-transparent sm:bg-transparent">
                <Link href="#contacto">
                  <MessageSquare className="mr-1.5 h-4 w-4" />
                  Hablar con nosotros
                </Link>
              </Button>
            </motion.div>

            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: "easeOut" }}
              className="mt-10 grid grid-cols-3 gap-4 border-t border-border/60 pt-6 sm:mt-12 sm:gap-6 sm:pt-8"
            >
              <Stat label="Disponibilidad" value="99.9%" />
              <Stat label="Cloud" value="AWS · DO" />
              <Stat label="Operación" value="24/7" />
            </motion.dl>
          </div>

          <div className="lg:col-span-5">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dd className="font-mono text-lg font-semibold tracking-tight sm:text-2xl">
        {value}
      </dd>
      <dt className="mt-1 text-xs text-muted-foreground">{label}</dt>
    </div>
  );
}

function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-md"
    >
      {/* Dashboard mock */}
      <div className="ring-glow relative overflow-hidden rounded-2xl border border-border/70 bg-card/70 backdrop-blur">
        <div className="flex items-center gap-2 border-b border-border/60 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/30" />
          <span className="ml-3 font-mono text-xs text-muted-foreground">
            mufin · dashboard
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 p-4">
          <MiniCard label="Transacciones" value="12.4k" trend="+8.2%" />
          <MiniCard label="Monto" value="CLP 84M" trend="+12.7%" />
          <div className="col-span-2 rounded-lg border border-border/60 bg-background/40 p-4">
            <p className="mb-2 text-xs text-muted-foreground">Pagos últimas 24h</p>
            <Sparkline />
          </div>
          <MiniCard label="POS activos" value="1.207" trend="+3" subtle />
          <MiniCard label="Latencia" value="42ms" trend="p95" subtle />
        </div>
      </div>

      {/* POS device pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="absolute -bottom-6 -left-6 hidden sm:block"
      >
        <div className="rounded-2xl border border-border/70 bg-card/80 p-3 backdrop-blur ring-glow">
          <PosIcon />
        </div>
      </motion.div>

      {/* Cloud pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="absolute -top-4 -right-4 hidden sm:block"
      >
        <div className="flex items-center gap-2 rounded-full border border-border/70 bg-card/80 px-3 py-1.5 text-xs backdrop-blur">
          <CloudIcon />
          <span className="font-mono">cloud · live</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

function MiniCard({
  label,
  value,
  trend,
  subtle,
}: {
  label: string;
  value: string;
  trend: string;
  subtle?: boolean;
}) {
  return (
    <div className="rounded-lg border border-border/60 bg-background/40 p-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
        {label}
      </p>
      <p className="mt-1 font-mono text-lg font-semibold">{value}</p>
      <p
        className={
          subtle
            ? "mt-0.5 text-[11px] text-muted-foreground"
            : "mt-0.5 text-[11px] text-accent"
        }
      >
        {trend}
      </p>
    </div>
  );
}

function Sparkline() {
  return (
    <svg viewBox="0 0 240 60" className="h-14 w-full" aria-hidden="true">
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(0.74 0.18 55)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="oklch(0.74 0.18 55)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 45 L20 38 L40 42 L60 30 L80 33 L100 22 L120 26 L140 18 L160 24 L180 14 L200 20 L220 10 L240 16 L240 60 L0 60 Z"
        fill="url(#spark)"
      />
      <path
        d="M0 45 L20 38 L40 42 L60 30 L80 33 L100 22 L120 26 L140 18 L160 24 L180 14 L200 20 L220 10 L240 16"
        fill="none"
        stroke="oklch(0.78 0.18 55)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PosIcon() {
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
      <rect
        x="10"
        y="6"
        width="44"
        height="52"
        rx="6"
        fill="oklch(0.22 0.04 285)"
        stroke="oklch(1 0 0 / 0.18)"
      />
      <rect x="16" y="12" width="32" height="20" rx="2" fill="oklch(0.56 0.25 305 / 0.35)" />
      <rect x="16" y="36" width="9" height="6" rx="1.5" fill="oklch(1 0 0 / 0.12)" />
      <rect x="27.5" y="36" width="9" height="6" rx="1.5" fill="oklch(1 0 0 / 0.12)" />
      <rect x="39" y="36" width="9" height="6" rx="1.5" fill="oklch(1 0 0 / 0.12)" />
      <rect x="16" y="44" width="9" height="6" rx="1.5" fill="oklch(1 0 0 / 0.12)" />
      <rect x="27.5" y="44" width="9" height="6" rx="1.5" fill="oklch(1 0 0 / 0.12)" />
      <rect x="39" y="44" width="9" height="6" rx="1.5" fill="oklch(0.74 0.18 55 / 0.5)" />
    </svg>
  );
}

function CloudIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-accent" aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.35 10.04A7.49 7.49 0 0 0 5.13 9.5 5 5 0 0 0 6 19.5h13a4.5 4.5 0 0 0 .35-9.46Z"
      />
    </svg>
  );
}
