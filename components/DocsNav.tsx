"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { DocMeta } from "@/lib/docs";

function NavList({
  docs,
  activePath,
  onNavigate,
}: {
  docs: DocMeta[];
  activePath: string | null;
  onNavigate?: () => void;
}) {
  return (
    <nav aria-label="Phase 01 specification" className="flex flex-col gap-0.5">
      <p className="mb-2 px-2.5 text-xs font-medium tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
        Phase 01 Specification
      </p>
      {docs.map((doc) => {
        const isActive =
          activePath !== null &&
          (doc.isReadme
            ? activePath === "/docs" || activePath === "/docs/"
            : activePath === doc.href);

        return (
          <Link
            key={doc.slug}
            href={doc.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={`group flex items-baseline gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors ${
              isActive
                ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-50"
            }`}
          >
            <span
              className={`w-6 shrink-0 font-mono text-xs ${
                isActive
                  ? "text-zinc-300 dark:text-zinc-600"
                  : "text-zinc-400 group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300"
              }`}
            >
              {doc.numberPrefix ?? "—"}
            </span>
            <span className="truncate">{doc.navLabel}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function DocsSidebarFallback({ docs }: { docs: DocMeta[] }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-zinc-200 bg-zinc-50/70 px-4 py-6 lg:block dark:border-zinc-800 dark:bg-zinc-950/60">
      <NavList docs={docs} activePath={null} />
    </aside>
  );
}

export function DocsShellNav({ docs }: { docs: DocMeta[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-docs-nav"
        className="inline-flex h-9 items-center gap-1.5 rounded-md border border-zinc-200 px-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 lg:hidden dark:border-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-900"
      >
        <span>{open ? "Close" : "Menu"}</span>
      </button>

      {open && (
        <div
          id="mobile-docs-nav"
          className="fixed inset-x-0 top-14 bottom-0 z-40 overflow-y-auto border-t border-zinc-200 bg-white px-4 py-5 lg:hidden dark:border-zinc-800 dark:bg-zinc-950"
        >
          <NavList
            docs={docs}
            activePath={pathname}
            onNavigate={() => setOpen(false)}
          />
        </div>
      )}
    </>
  );
}

export function DocsDesktopSidebar({ docs }: { docs: DocMeta[] }) {
  const pathname = usePathname();

  return (
    <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-72 shrink-0 overflow-y-auto border-r border-zinc-200 bg-zinc-50/70 px-4 py-6 lg:block dark:border-zinc-800 dark:bg-zinc-950/60">
      <NavList docs={docs} activePath={pathname} />
    </aside>
  );
}
