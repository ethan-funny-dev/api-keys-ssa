"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="hidden w-60 flex-shrink-0 border-r border-zinc-200 bg-white/80 px-4 py-6 text-sm dark:border-zinc-800 dark:bg-zinc-900/80 sm:flex sm:flex-col">
      <div className="mb-8 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-50 dark:text-zinc-900">
          VT
        </div>
        <span className="text-base font-semibold tracking-tight">Ethan AI</span>
      </div>

      <nav className="space-y-1">
        <div className="px-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
          Pages
        </div>
        <button className="flex w-full items-center justify-between rounded-lg bg-zinc-900 px-3 py-2 text-left text-sm font-medium text-zinc-50 shadow-sm dark:bg-zinc-100 dark:text-zinc-900">
          <span>Overview</span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </button>

        <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70">
          <span>Research Assistant</span>
        </button>
        <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70">
          <span>Research Reports</span>
        </button>
        <Link href="/playground" className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70">
          <span>API Playground</span>
        </Link>

        <div className="mt-4 px-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
          Billing
        </div>
        <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70">
          <span>Invoices</span>
        </button>

        <div className="mt-4 px-2 text-[11px] font-semibold uppercase tracking-wide text-zinc-500">
          Help
        </div>
        <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/70">
          <span>Documentation</span>
        </button>
      </nav>

      <div className="mt-auto flex items-center gap-2 rounded-lg px-3 py-3 text-xs text-zinc-500 dark:text-zinc-400">
        <div className="h-8 w-8 rounded-full bg-zinc-200 dark:bg-zinc-800" />
        <div>
          <div className="text-sm font-medium text-zinc-800 dark:text-zinc-100">
            Eden Marco
          </div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            eden@example.com
          </div>
        </div>
      </div>
    </aside>
  );
}