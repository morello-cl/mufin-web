import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Mail, MapPin } from "lucide-react";
import { VERSION_TAG } from "@/lib/version";
import { DTEX_URL, PARKING_CASH_URL } from "@/lib/seo";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .78 0 1.74v20.51C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.75V1.74C24 .78 23.2 0 22.22 0z" />
    </svg>
  );
}

const groups: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Plataformas",
    links: [
      { label: "Ir a DTEx®", href: DTEX_URL },
      { label: "Ir a ParkingCash®", href: PARKING_CASH_URL },
      { label: "Smart City", href: "/#smart-city" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Quiénes somos", href: "/#quienes-somos" },
      { label: "Infraestructura", href: "/#infraestructura" },
      { label: "Seguridad y PCI", href: "/#seguridad" },
      { label: "Casos reales", href: "/#casos" },
      { label: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de privacidad", href: "/privacidad" },
      { label: "Términos de uso", href: "/terminos" },
      { label: "Contacto", href: "/#contacto" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border/60 bg-background/40">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              MUFIN SpA — plataformas fintech y smart city para comercio, pagos y
              administración urbana.
            </p>
            <address className="mt-6 space-y-2 text-sm not-italic text-muted-foreground">
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <a className="hover:text-foreground" href="mailto:ventas@mufin.cl">
                  ventas@mufin.cl
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                Villarrica, Región de la Araucanía, Chile
              </p>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:col-start-6 md:grid-cols-3">
            {groups.map((group) => (
              <div key={group.title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/80">
                  {group.title}
                </h4>
                <ul className="mt-4 space-y-2">
                  {group.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p className="max-w-xl">
            © {new Date().getFullYear()} MUFIN SpA · RUT 77.135.262-6 · Todos los
            derechos reservados. DTEx® y ParkingCash® son marcas registradas de
            MUFIN SpA.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden sm:inline">
              Infraestructura: AWS · DigitalOcean · Ably · Migadu
            </span>
            <Link
              href="/changelog"
              className="rounded-full border border-border/60 px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/40 hover:text-foreground"
              title="Ver changelog"
            >
              {VERSION_TAG}
            </Link>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-md border border-border/60 p-2 transition-colors hover:border-foreground/40 hover:text-foreground"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
