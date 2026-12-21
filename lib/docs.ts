import fs from "node:fs";
import path from "node:path";
import { Marked, Renderer, type Tokens } from "marked";
import sanitizeHtml from "sanitize-html";

const DOCS_DIR = path.join(process.cwd(), "public", "specification", "phase01");
const ALLOWED_LINK_SCHEMES = new Set(["http:", "https:", "mailto:"]);
const ALLOWED_IMAGE_SCHEMES = new Set(["http:", "https:"]);

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "p",
    "br",
    "hr",
    "blockquote",
    "ul",
    "ol",
    "li",
    "pre",
    "code",
    "em",
    "strong",
    "del",
    "s",
    "a",
    "img",
    "table",
    "thead",
    "tbody",
    "tr",
    "th",
    "td",
    "div",
    "input",
  ],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "title"],
    h1: ["id"],
    h2: ["id"],
    h3: ["id"],
    h4: ["id"],
    h5: ["id"],
    h6: ["id"],
    code: ["class"],
    div: ["class"],
    th: ["align"],
    td: ["align"],
    ol: ["start"],
    input: ["type", "checked", "disabled"],
  },
  allowedClasses: {
    div: ["doc-code-block", "doc-code-lang", "doc-table-wrap"],
    code: [/^language-[a-z0-9_-]+$/i],
  },
  allowedSchemes: ["http", "https", "mailto"],
  allowedSchemesByTag: {
    a: ["http", "https", "mailto"],
    img: ["http", "https"],
  },
  allowProtocolRelative: false,
  disallowedTagsMode: "discard",
  transformTags: {
    a(tagName, attribs) {
      const href = attribs.href;
      if (!href) {
        return { tagName: "span", attribs: {} };
      }

      const normalized = normalizeHref(href);
      if (!normalized) {
        return { tagName: "span", attribs: {} };
      }

      const nextAttribs: sanitizeHtml.Attributes = {
        href: normalized.href,
      };
      if (attribs.title) {
        nextAttribs.title = attribs.title;
      }
      if (normalized.external) {
        nextAttribs.target = "_blank";
        nextAttribs.rel = "noopener noreferrer";
      }

      return { tagName, attribs: nextAttribs };
    },
    input(tagName, attribs) {
      if (attribs.type?.toLowerCase() !== "checkbox") {
        return { tagName: "span", attribs: {} };
      }
      const nextAttribs: sanitizeHtml.Attributes = {
        type: "checkbox",
        disabled: "",
      };
      if ("checked" in attribs) {
        nextAttribs.checked = "";
      }
      return { tagName, attribs: nextAttribs };
    },
  },
};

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

function stripControlAndTrim(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]+/g, "").trim();
}

function isSafeInternalPath(value: string): boolean {
  return value.startsWith("/") && !value.startsWith("//") && !value.startsWith("/\\");
}

function normalizeHref(rawHref: string): {
  href: string;
  external: boolean;
} | null {
  const cleanedRaw = stripControlAndTrim(rawHref);
  if (!cleanedRaw) {
    return null;
  }

  if (cleanedRaw.startsWith("#")) {
    return { href: cleanedRaw, external: false };
  }

  if (cleanedRaw.startsWith("//") || cleanedRaw.startsWith("/\\")) {
    return null;
  }

  if (isSafeInternalPath(cleanedRaw)) {
    return { href: cleanedRaw, external: false };
  }

  const hashIndex = cleanedRaw.indexOf("#");
  const pathPart = hashIndex >= 0 ? cleanedRaw.slice(0, hashIndex) : cleanedRaw;
  const hashPart = hashIndex >= 0 ? cleanedRaw.slice(hashIndex) : "";
  const relativePath = pathPart.replace(/^\.\//, "");

  if (/\.md$/i.test(relativePath) && !/^[a-z][a-z0-9+.-]*:/i.test(relativePath)) {
    const slug = relativePath.replace(/\.md$/i, "");
    if (!/^[a-z0-9._-]+$/i.test(slug) || slug.includes("..")) {
      return null;
    }
    if (slug.toLowerCase() === "readme") {
      return { href: `/docs${hashPart}`, external: false };
    }
    return { href: `/docs/${slug}${hashPart}`, external: false };
  }

  try {
    const parsed = new URL(cleanedRaw);
    if (!ALLOWED_LINK_SCHEMES.has(parsed.protocol)) {
      return null;
    }
    return {
      href: parsed.toString(),
      external: parsed.protocol === "http:" || parsed.protocol === "https:",
    };
  } catch {
    return null;
  }
}

function normalizeImageSrc(rawSrc: string): string | null {
  const cleanedRaw = stripControlAndTrim(rawSrc);
  if (!cleanedRaw || cleanedRaw.startsWith("//") || cleanedRaw.startsWith("/\\")) {
    return null;
  }

  if (isSafeInternalPath(cleanedRaw)) {
    return cleanedRaw;
  }

  try {
    const parsed = new URL(cleanedRaw);
    if (!ALLOWED_IMAGE_SCHEMES.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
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
        const normalized = normalizeHref(token.href);
        if (!normalized) {
          return inner;
        }
        const titleAttr = token.title
          ? ` title="${escapeHtml(token.title)}"`
          : "";
        const externalAttrs = normalized.external
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";
        return `<a href="${escapeHtml(normalized.href)}"${titleAttr}${externalAttrs}>${inner}</a>`;
      },
      image(token: Tokens.Image) {
        const src = normalizeImageSrc(token.href);
        const alt = escapeHtml(token.text ?? "");
        if (!src) {
          return alt;
        }
        const titleAttr = token.title
          ? ` title="${escapeHtml(token.title)}"`
          : "";
        return `<img src="${escapeHtml(src)}" alt="${alt}"${titleAttr} />`;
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

export function renderMarkdownToHtml(markdown: string): string {
  const renderer = createMarkdownRenderer();
  const rawHtml = renderer.parse(markdown, { async: false });
  return sanitizeHtml(rawHtml, SANITIZE_OPTIONS);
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
  const html = renderMarkdownToHtml(rawMarkdown);

  return {
    ...meta,
    html,
    prev: index > 0 ? docs[index - 1] : null,
    next: index < docs.length - 1 ? docs[index + 1] : null,
  };
}
