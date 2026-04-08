"use client";

import Sidebar from "@/components/Sidebar";

export default function ProtectedPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex max-w-6xl">
        <Sidebar />

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mb-2 text-xs uppercase tracking-wide text-zinc-500">
            Pages / Protected
          </div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Protected
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Your API key is valid.
          </p>
        </main>
      </div>
    </div>
  );
}