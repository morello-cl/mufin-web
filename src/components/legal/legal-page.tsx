import * as React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  updatedAt: string;
  version?: string;
  children: React.ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  updatedAt,
  version = "v1",
  children,
}: LegalPageProps) {
  return (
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
            {eyebrow}
          </p>
          <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Última actualización: {updatedAt} · {version}
          </p>
        </header>

        <article
          className="
            prose prose-invert mt-10 max-w-none
            prose-headings:font-semibold prose-headings:tracking-tight
            prose-h2:mt-12 prose-h2:text-2xl prose-h2:scroll-mt-24
            prose-h3:mt-8 prose-h3:text-lg
            prose-p:text-foreground/85 prose-li:text-foreground/85
            prose-a:text-accent prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground
            prose-hr:border-border/60
          "
        >
          {children}
        </article>
      </div>
    </section>
  );
}
