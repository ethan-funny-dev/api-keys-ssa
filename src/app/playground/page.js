"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import NotificationToast from "@/components/NotificationToast";

export default function PlaygroundPage() {
  const router = useRouter();

  const [apiKey, setApiKey] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();

    const key = apiKey.trim();
    if (!key) {
      setError("Invalid API key");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const res = await fetch("/api/keys/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ apiKey: key }),
      });

      if (!res.ok) {
        setError("Invalid API key");
        return;
      }

      const data = await res.json();
      if (!data?.valid) {
        setError("Invalid API key");
        return;
      }

      router.push("/protected");
    } catch {
      setError("Invalid API key");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex max-w-6xl">
        <Sidebar />

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div className="mb-6">
            <div className="text-xs uppercase tracking-wide text-zinc-500">
              Pages / API Playground
            </div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              API Playground
            </h1>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Paste an API key to continue.
            </p>
          </div>

          <section className="max-w-xl rounded-2xl border border-zinc-200 bg-white/90 p-5 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
            <form onSubmit={onSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium">
                  API key
                </label>
                <input
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="tv1y_..."
                  className="block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-200 dark:focus:ring-zinc-200"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-10 items-center justify-center rounded-full bg-zinc-900 px-5 text-sm font-medium text-zinc-50 shadow-sm hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {submitting ? "Checking..." : "Continue"}
              </button>
            </form>
          </section>
        </main>
      </div>

      <NotificationToast
        open={Boolean(error)}
        message={error}
        variant="error"
        onClose={() => setError("")}
      />
    </div>
  );
}