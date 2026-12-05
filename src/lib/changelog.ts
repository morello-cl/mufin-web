import fs from "node:fs";
import path from "node:path";

export type ChangeKind =
  | "Agregado"
  | "Cambiado"
  | "Obsoleto"
  | "Removido"
  | "Corregido"
  | "Seguridad"
  | "SEO"
  | "Tech"
  | string;

export type ChangelogSection = {
  kind: ChangeKind;
  items: string[];
};

export type ChangelogRelease = {
  version: string;
  date: string | null;
  isUnreleased: boolean;
  sections: ChangelogSection[];
};

// Supports both Keep-a-Changelog (`## [0.1.0] - 2026-05-25`) and
// commit-and-tag-version (`## [0.1.0](compare-url) (2026-05-25)` or `### [0.1.1] (date)`).
// Prefer the date when the only parenthesized value could also look like a link.
const HEADING_RELEASE =
  /^#{2,3}\s+\[?(\d+\.\d+\.\d+(?:-[\w.]+)?|[Uu]nreleased)\]?(?:\([^)]*\))??(?:\s*[-(]\s*(\d{4}-\d{2}-\d{2})\)?)?\s*$/;
const HEADING_SECTION = /^#{3,4}\s+(.+)$/;
const LIST_ITEM = /^[-*]\s+(.+)$/;
const LINK_DEF = /^\[([^\]]+)\]:/;

function stripInlineMd(line: string): string {
  // Convert basic markdown to HTML-safe text:
  //   `code` → <code>code</code>, **bold** → <strong>, [text](url) → <a>
  return line
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" rel="noopener noreferrer" target="_blank">$1</a>',
    );
}

export function parseChangelog(markdown: string): ChangelogRelease[] {
  const lines = markdown.split(/\r?\n/);
  const releases: ChangelogRelease[] = [];
  let current: ChangelogRelease | null = null;
  let section: ChangelogSection | null = null;

  for (const raw of lines) {
    const line = raw.trimEnd();

    if (LINK_DEF.test(line)) continue;

    const releaseMatch = line.match(HEADING_RELEASE);
    if (releaseMatch) {
      if (current) releases.push(current);
      const version = releaseMatch[1];
      const date = releaseMatch[2] ?? null;
      const isUnreleased = /unreleased/i.test(version);
      current = { version, date, isUnreleased, sections: [] };
      section = null;
      continue;
    }

    if (!current) continue;

    const sectionMatch = line.match(HEADING_SECTION);
    if (sectionMatch) {
      section = { kind: sectionMatch[1], items: [] };
      current.sections.push(section);
      continue;
    }

    const itemMatch = line.match(LIST_ITEM);
    if (itemMatch && section) {
      section.items.push(stripInlineMd(itemMatch[1]));
      continue;
    }
  }

  if (current) releases.push(current);
  return releases;
}

export function loadChangelog(): ChangelogRelease[] {
  const filePath = path.join(process.cwd(), "CHANGELOG.md");
  const raw = fs.readFileSync(filePath, "utf-8");
  return parseChangelog(raw);
}

const KIND_TONE: Record<string, string> = {
  Agregado: "text-emerald-300 border-emerald-300/40 bg-emerald-300/10",
  Cambiado: "text-sky-300 border-sky-300/40 bg-sky-300/10",
  Corregido: "text-amber-300 border-amber-300/40 bg-amber-300/10",
  Removido: "text-rose-300 border-rose-300/40 bg-rose-300/10",
  Obsoleto: "text-zinc-300 border-zinc-300/40 bg-zinc-300/10",
  Seguridad: "text-violet-300 border-violet-300/40 bg-violet-300/10",
  SEO: "text-fuchsia-300 border-fuchsia-300/40 bg-fuchsia-300/10",
  Tech: "text-cyan-300 border-cyan-300/40 bg-cyan-300/10",
};

export function kindTone(kind: ChangeKind): string {
  return KIND_TONE[kind] ?? "text-foreground/80 border-border bg-card/40";
}
