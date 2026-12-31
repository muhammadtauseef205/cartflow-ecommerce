import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-zinc-200/80 bg-white py-10 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-sky-500 font-mono text-[11px] font-bold text-white">
              CF
            </span>
            <span className="text-sm font-semibold text-zinc-950 dark:text-white">
              CartFlow
            </span>
          </div>
          <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
            Interactive e-commerce storefront demo by Muhammad Tauseef. Try
            codes <span className="font-mono text-indigo-600 dark:text-indigo-400">FLOW10</span>,{" "}
            <span className="font-mono text-indigo-600 dark:text-indigo-400">SAVE20</span>, or{" "}
            <span className="font-mono text-indigo-600 dark:text-indigo-400">FREESHIP</span>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <a
            href="https://muhammad-tauseef.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <span>Portfolio</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://github.com/muhammadtauseef205/cartflow-ecommerce"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <span>Frontend Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="https://github.com/muhammadtauseef205/cartflow-api"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            <span>Backend Repo</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
