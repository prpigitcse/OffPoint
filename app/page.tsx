import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-1 items-center justify-center bg-zinc-50 px-6 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="flex w-full max-w-xl flex-col items-center gap-6 text-center">
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            OffPoint
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Specialised neural presentation generation system. This site is
            currently a placeholder while Phase 01 specifications are under
            review.
          </p>
        </div>
        <Link
          href="/docs"
          className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-900 px-7 text-sm font-medium text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
        >
          Docs
        </Link>
      </main>
    </div>
  );
}
