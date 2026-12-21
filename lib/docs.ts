import fs from "node:fs";
import path from "node:path";
import { Marked, Renderer, type Tokens } from "marked";

const DOCS_DIR = path.join(process.cwd(), "public", "specification", "phase01");

export interface DocMeta {
  slug: string;
  filename: string;
  href: string;
  numberPrefix: string | null;
  title: string;
  navLabel: string;
  isReadme: boolean;
}

export interface DocPage extends DocMeta {
  html: string;
  prev: DocMeta | null;
  next: DocMeta | null;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]*>/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractTitle(markdown: string, fallback: string): string {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : fallback;
}

function formatNavLabel(title: string, isReadme: boolean): string {
  if (isReadme) {
    return "README";
  }
  return title.replace(/^\d+\s*[—–-]\s*/, "").trim() || title;
}

function rewriteMarkdownHref(rawHref: string): {
  href: string;
  external: boolean;
} {
  if (/^https?:\/\//i.test(rawHref)) {
    return { href: rawHref, external: true };
  }

  if (
    rawHref.startsWith("#") ||
    rawHref.startsWith("mailto:") ||
    rawHref.startsWith("/")
  ) {
    return { href: rawHref, external: false };
  }

  const hashIndex = rawHref.indexOf("#");
  const pathPart = hashIndex >= 0 ? rawHref.slice(0, hashIndex) : rawHref;
  const hashPart = hashIndex >= 0 ? rawHref.slice(hashIndex) : "";
  const cleaned = pathPart.replace(/^\.\//, "");

  if (/\.md$/i.test(cleaned)) {
    const slug = cleaned.replace(/\.md$/i, "");
    if (slug.toLowerCase() === "readme") {
      return { href: `/docs${hashPart}`, external: false };
    }
    return { href: `/docs/${slug}${hashPart}`, external: false };
  }

  return { href: rawHref, external: false };
}

function createMarkdownRenderer(): Marked {
  const defaultRenderer = new Renderer();
  const seenHeadingIds = new Map<string, number>();

  return new Marked({
    gfm: true,
    breaks: false,
    renderer: {
      heading(token: Tokens.Heading) {
        const inner = this.parser.parseInline(token.tokens);
        const baseId = slugifyHeading(token.text) || `section-${token.depth}`;
        const count = seenHeadingIds.get(baseId) ?? 0;
        seenHeadingIds.set(baseId, count + 1);
        const id = count === 0 ? baseId : `${baseId}-${count}`;
        return `<h${token.depth} id="${escapeHtml(id)}">${inner}</h${token.depth}>\n`;
      },
      link(token: Tokens.Link) {
        const inner = this.parser.parseInline(token.tokens);
        const { href, external } = rewriteMarkdownHref(token.href);
        const titleAttr = token.title
          ? ` title="${escapeHtml(token.title)}"`
          : "";
        const externalAttrs = external
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        return `<a href="${escapeHtml(href)}"${titleAttr}${externalAttrs}>${inner}</a>`;
      },
      code(token: Tokens.Code) {
        const lang = (token.lang ?? "").trim().split(/\s+/)[0] ?? "";
        const langHeader = lang
          ? `<div class="doc-code-lang">${escapeHtml(lang)}</div>`
          : "";
        const classAttr = lang
          ? ` class="language-${escapeHtml(lang)}"`
          : "";
        const codeContent = token.escaped ? token.text : escapeHtml(token.text);
        return `<div class="doc-code-block">${langHeader}<pre><code${classAttr}>${codeContent}</code></pre></div>\n`;
      },
      table(token: Tokens.Table) {
        const tableHtml = defaultRenderer.table.call(this, token);
        return `<div class="doc-table-wrap">${tableHtml}</div>\n`;
      },
      html(token: Tokens.HTML | Tokens.Tag) {
        return escapeHtml(token.text);
      },
    },
  });
}

function getSortedFilenames(): string[] {
  const entries = fs.readdirSync(DOCS_DIR, { withFileTypes: true });
  const mdFiles = entries
    .filter((entry) => entry.isFile() && /\.md$/i.test(entry.name))
    .map((entry) => entry.name);

  return mdFiles.sort((a, b) => {
    const aIsReadme = a.toLowerCase() === "readme.md";
    const bIsReadme = b.toLowerCase() === "readme.md";
    if (aIsReadme && !bIsReadme) return -1;
    if (!aIsReadme && bIsReadme) return 1;

    const aMatch = a.match(/^(\d+)[-_.\s]/);
    const bMatch = b.match(/^(\d+)[-_.\s]/);

    if (aMatch && bMatch) {
      const diff =
        Number.parseInt(aMatch[1], 10) - Number.parseInt(bMatch[1], 10);
      if (diff !== 0) return diff;
    } else if (aMatch) {
      return -1;
    } else if (bMatch) {
      return 1;
    }

    return a.localeCompare(b, "en", { numeric: true });
  });
}

export function getAllDocs(): DocMeta[] {
  const files = getSortedFilenames();
  return files.map((filename) => {
    const fullPath = path.join(DOCS_DIR, filename);
    const content = fs.readFileSync(fullPath, "utf8");
    const slug = filename.replace(/\.md$/i, "");
    const isReadme = filename.toLowerCase() === "readme.md";
    const prefixMatch = filename.match(/^(\d+)[-_.\s]/);
    const title = extractTitle(content, slug);

    return {
      slug,
      filename,
      href: isReadme ? "/docs" : `/docs/${slug}`,
      numberPrefix: isReadme ? null : (prefixMatch?.[1] ?? null),
      title,
      navLabel: formatNavLabel(title, isReadme),
      isReadme,
    };
  });
}

export function getDocSlugs(): string[] {
  return getAllDocs()
    .filter((doc) => !doc.isReadme)
    .map((doc) => doc.slug);
}

export function getDocBySlug(slug: string): DocPage | null {
  const docs = getAllDocs();
  const normalizedTarget = slug.toLowerCase();
  const index = docs.findIndex((doc) =>
    normalizedTarget === "readme"
      ? doc.isReadme
      : doc.slug.toLowerCase() === normalizedTarget,
  );

  if (index === -1) {
    return null;
  }

  const meta = docs[index];
  const fullPath = path.join(DOCS_DIR, meta.filename);
  const rawMarkdown = fs.readFileSync(fullPath, "utf8");
  const renderer = createMarkdownRenderer();
  const html = renderer.parse(rawMarkdown, { async: false });

  return {
    ...meta,
    html,
    prev: index > 0 ? docs[index - 1] : null,
    next: index < docs.length - 1 ? docs[index + 1] : null,
  };
}
