import Link from "next/link";
import { Suspense } from "react";
import {
  DocsDesktopSidebar,
  DocsShellNav,
  DocsSidebarFallback,
} from "@/components/DocsNav";
import { getAllDocs } from "@/lib/docs";

export default function DocsLayout({ children }: LayoutProps<"/docs">) {
  const docs = getAllDocs();

  return (
    <div className="flex min-h-full flex-1 flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/90 px-4 backdrop-blur sm:px-6 dark:border-zinc-800 dark:bg-zinc-950/90">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight text-zinc-950 dark:text-zinc-50"
          >
            OffPoint
          </Link>
          <span
            aria-hidden="true"
            className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"
          />
          <Link
            href="/docs"
            className="text-sm text-zinc-600 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            Docs
          </Link>
        </div>

        <Suspense fallback={null}>
          <DocsShellNav docs={docs} />
        </Suspense>
      </header>

      <div className="flex flex-1">
        <Suspense fallback={<DocsSidebarFallback docs={docs} />}>
          <DocsDesktopSidebar docs={docs} />
        </Suspense>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
