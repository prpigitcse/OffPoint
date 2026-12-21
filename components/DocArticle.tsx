import Link from "next/link";
import type { DocPage } from "@/lib/docs";

export function DocArticle({ doc }: { doc: DocPage }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-6 py-8 sm:px-10 sm:py-10">
      <div className="mb-5 flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
        <Link
          href="/docs"
          className="transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          Docs
        </Link>
        <span aria-hidden="true">/</span>
        <span>Phase 01</span>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-zinc-700 dark:text-zinc-300">
          {doc.filename}
        </span>
      </div>

      <article
        className="doc-prose"
        dangerouslySetInnerHTML={{ __html: doc.html }}
      />

      <nav
        aria-label="Document pagination"
        className="mt-14 grid grid-cols-1 gap-3 border-t border-zinc-200 pt-6 sm:grid-cols-2 dark:border-zinc-800"
      >
        {doc.prev ? (
          <Link
            href={doc.prev.href}
            className="flex flex-col gap-1 rounded-lg border border-zinc-200 px-4 py-3 text-left transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Previous
            </span>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {doc.prev.numberPrefix ? `${doc.prev.numberPrefix} — ` : ""}
              {doc.prev.navLabel}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {doc.next ? (
          <Link
            href={doc.next.href}
            className="flex flex-col gap-1 rounded-lg border border-zinc-200 px-4 py-3 text-right transition-colors hover:border-zinc-400 hover:bg-zinc-50 sm:items-end dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
          >
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Next
            </span>
            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              {doc.next.numberPrefix ? `${doc.next.numberPrefix} — ` : ""}
              {doc.next.navLabel}
            </span>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}
