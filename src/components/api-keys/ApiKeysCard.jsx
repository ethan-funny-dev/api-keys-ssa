"use client";

import ApiKeysTable from "@/components/api-keys/ApiKeysTable";

export default function ApiKeysCard({
  keys,
  loading,
  editingId,
  editingName,
  setEditingName,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onCopy,
  onOpenCreate,
}) {
  return (
    <section className="rounded-2xl border border-zinc-200 bg-white/90 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/80">
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 text-sm dark:border-zinc-800">
        <div>
          <h2 className="text-sm font-semibold">API Keys</h2>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            The key is used to authenticate your requests to the Research API.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenCreate}
          className="inline-flex h-8 items-center gap-1 rounded-full bg-zinc-900 px-3 text-xs font-medium text-zinc-50 shadow-sm hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          <span className="text-base leading-none">+</span>
          <span>New key</span>
        </button>
      </div>

      <ApiKeysTable
        keys={keys}
        loading={loading}
        editingId={editingId}
        editingName={editingName}
        setEditingName={setEditingName}
        onStartEdit={onStartEdit}
        onCancelEdit={onCancelEdit}
        onSaveEdit={onSaveEdit}
        onDelete={onDelete}
        onCopy={onCopy}
      />
    </section>
  );
}