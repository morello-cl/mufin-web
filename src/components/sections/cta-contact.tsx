"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { Section, Reveal } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "loading" | "success" | "error";

export function CtaContact() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("loading");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          company: form.get("company"),
          email: form.get("email"),
          phone: form.get("phone"),
          topic: form.get("topic"),
          message: form.get("message"),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "No se pudo enviar el mensaje.");
      }
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Error desconocido.");
    }
  }

  return (
    <Section id="contacto" className="pb-32">
      <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/40 p-8 backdrop-blur sm:p-12 lg:p-16">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-32 right-0 h-72 w-72 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div className="absolute inset-0 grid-fade opacity-50" />
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Hablemos
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Tecnología escalable para{" "}
                <span className="text-gradient-brand">
                  comercio, pagos y ciudades
                </span>
                .
              </h2>
              <p className="mt-5 text-pretty text-muted-foreground">
                Trabajamos con comercios, municipalidades, partners tecnológicos,
                adquirentes, PSP y redes de pago. Cuéntanos qué necesitas y
                respondemos en menos de 48 horas.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-foreground/85">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <a className="hover:text-foreground" href="mailto:ventas@mufin.cl">
                    ventas@mufin.cl
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <a className="hover:text-foreground" href="tel:+56971584901">
                    +56 9 7158 4901
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Sede en Villarrica, Región de la Araucanía
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Demos disponibles para DTEx® y ParkingCash®
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex h-full flex-col items-start justify-center rounded-2xl border border-accent/40 bg-accent/5 p-8"
              >
                <CheckCircle2 className="h-8 w-8 text-accent" />
                <h3 className="mt-4 text-xl font-semibold">Mensaje enviado</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Gracias por contactarnos. Te responderemos en menos de 48 horas.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-6"
                  onClick={() => setStatus("idle")}
                >
                  Enviar otro mensaje
                </Button>
              </motion.div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="grid gap-4 rounded-2xl border border-border/70 bg-background/30 p-6 backdrop-blur sm:p-7"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Nombre" name="name" required autoComplete="name" />
                  <Field label="Empresa / Municipio" name="company" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field
                    label="Email corporativo"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                  />
                  <Field label="Teléfono" name="phone" type="tel" autoComplete="tel" />
                </div>
                <Field
                  label="Tema"
                  name="topic"
                  placeholder="DTEx®, ParkingCash®, partnership, licitación…"
                />
                <div className="grid gap-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Cuéntanos brevemente qué buscas y te respondemos pronto."
                    className="bg-background/40"
                  />
                </div>

                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-muted-foreground">
                    Al enviar aceptas la{" "}
                    <a
                      href="/privacidad"
                      className="underline decoration-accent/60 underline-offset-2 hover:text-foreground"
                    >
                      política de privacidad
                    </a>{" "}
                    de MUFIN SpA.
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === "loading"}
                    className="ring-glow w-full sm:w-auto"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Enviar mensaje
                      </>
                    )}
                  </Button>
                </div>

                {status === "error" && (
                  <p className="text-sm text-destructive">{error}</p>
                )}
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  required,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-accent"> *</span>}
      </Label>
      <Input
        id={name}
        name={name}
        required={required}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="bg-background/40"
      />
    </div>
  );
}
