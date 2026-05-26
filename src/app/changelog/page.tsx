import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { kindTone, loadChangelog } from "@/lib/changelog";
import { VERSION_TAG } from "@/lib/version";
import {
  SITE_URL,
  articleSchema,
  breadcrumbSchema,
  jsonLd,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Changelog",
  description:
    "Historial de cambios del sitio mufin.cl. Nuevas funcionalidades, mejoras, correcciones y avances de la plataforma — versionado con Semantic Versioning.",
  alternates: { canonical: `${SITE_URL}/changelog` },
  robots: { index: true, follow: true },
};

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map((n) => parseInt(n, 10));
  if (!y || !m || !d) return iso;
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function ChangelogPage() {
  const releases = loadChangelog();

  const breadcrumb = breadcrumbSchema([
    { name: "Inicio", url: `${SITE_URL}/` },
    { name: "Changelog", url: `${SITE_URL}/changelog` },
  ]);

  const releaseArticles = releases
    .filter((r) => !r.isUnreleased && r.date)
    .map((r) =>
      articleSchema({
        headline: `mufin v${r.version} — release notes`,
        description: r.sections
          .flatMap((s) => s.items)
          .slice(0, 3)
          .join(" · ")
          .replace(/<[^>]+>/g, "")
          .slice(0, 160),
        url: `${SITE_URL}/changelog#${r.version.toLowerCase()}`,
        datePublished: `${r.date}T00:00:00-04:00`,
      }),
    );

  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <section className="pt-32 pb-24 sm:pt-40">
          <div className="container-page max-w-3xl">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al inicio
            </Link>

            <header className="mt-8 border-b border-border/60 pb-8">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                Producto
              </p>
              <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                Changelog
              </h1>
              <p className="mt-4 text-pretty text-muted-foreground sm:text-lg">
                Historial de cambios de mufin.cl. Formato{" "}
                <a
                  href="https://keepachangelog.com/es-ES/1.1.0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Keep a Changelog
                </a>{" "}
                · versionado con{" "}
                <a
                  href="https://semver.org/lang/es/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  Semantic Versioning
                </a>
                .
              </p>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/40 px-3 py-1 font-mono text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Versión actual: <strong>{VERSION_TAG}</strong>
              </div>
            </header>

            <ol className="mt-12 space-y-14">
              {releases.map((rel) => (
                <li
                  key={rel.version}
                  id={rel.version.toLowerCase()}
                  className="relative scroll-mt-24"
                >
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h2 className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl">
                      {rel.isUnreleased ? "Próxima versión" : `v${rel.version}`}
                    </h2>
                    {rel.date && (
                      <time
                        dateTime={rel.date}
                        className="text-sm text-muted-foreground"
                      >
                        {formatDate(rel.date)}
                      </time>
                    )}
                    {rel.version === VERSION_TAG.slice(1) && (
                      <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-accent">
                        Actual
                      </span>
                    )}
                  </div>

                  {rel.sections.length === 0 ? (
                    <p className="mt-4 text-sm text-muted-foreground">
                      Sin cambios documentados aún.
                    </p>
                  ) : (
                    <div className="mt-6 space-y-6">
                      {rel.sections.map((section) => (
                        <section key={section.kind}>
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider ${kindTone(section.kind)}`}
                          >
                            {section.kind}
                          </span>
                          <ul className="mt-3 space-y-2 pl-1 text-sm text-foreground/85">
                            {section.items.map((item, i) => (
                              <li
                                key={i}
                                className="flex gap-2 leading-relaxed"
                              >
                                <span
                                  className="mt-2 inline-block h-1 w-1 shrink-0 rounded-full bg-accent"
                                  aria-hidden="true"
                                />
                                <span
                                  className="[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_code]:rounded [&_code]:bg-background/60 [&_code]:px-1 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-xs"
                                  dangerouslySetInnerHTML={{ __html: item }}
                                />
                              </li>
                            ))}
                          </ul>
                        </section>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>

            <hr className="mt-16 border-border/60" />
            <p className="mt-8 text-sm text-muted-foreground">
              ¿Te interesa estar al tanto de las novedades?{" "}
              <Link
                href="/#contacto"
                className="text-accent hover:underline"
              >
                Escríbenos
              </Link>{" "}
              y te avisamos cuando publiquemos algo relevante para ti.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Ver también:{" "}
              <Link href="/privacidad" className="hover:text-foreground">
                Política de privacidad
              </Link>{" "}
              ·{" "}
              <Link href="/terminos" className="hover:text-foreground">
                Términos de uso
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd(breadcrumb)}
      />
      {releaseArticles.map((article, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLd(article)}
        />
      ))}
    </>
  );
}
