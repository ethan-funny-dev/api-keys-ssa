"use client";

import { useState } from "react";

export default function ApiKeysRow({
  apiKey,
  idx,
  editing,
  editingName,
  setEditingName,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onDelete,
  onCopy,
  formatDate,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <tr className="border-b border-zinc-100 last:border-0 dark:border-zinc-800">
      <td className="px-5 py-3 align-middle">
        {editing ? (
          <input
            type="text"
            value={editingName}
            onChange={(e) => setEditingName(e.target.value)}
            className="w-full rounded-md border border-zinc-300 bg-white px-2 py-1 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-1 focus:ring-zinc-900 dark:border-zinc-600 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-zinc-200 dark:focus:ring-zinc-200"
          />
        ) : (
          <span className="font-medium text-zinc-900 dark:text-zinc-50">
            {apiKey.name}
          </span>
        )}
      </td>

      <td className="px-5 py-3 align-middle text-xs text-zinc-500">
        {apiKey.usage ?? idx * 4}
      </td>

      <td className="px-5 py-3 align-middle">
        <code className="rounded bg-zinc-900/5 px-2 py-1 text-xs font-mono text-zinc-800 dark:bg-zinc-100/5 dark:text-zinc-200">
          {visible
            ? apiKey.fullKey ?? apiKey.prefix ?? "tv1y************************"
            : apiKey.prefix ?? "tv1y************************"}
        </code>
      </td>

      <td className="px-5 py-3 align-middle text-xs text-zinc-500">
        {formatDate(apiKey.createdAt)}
      </td>

      <td className="px-5 py-3 align-middle text-xs text-zinc-500">
        {formatDate(apiKey.lastUsedAt)}
      </td>

      <td className="px-5 py-3 align-middle">
        <div className="flex justify-end gap-2 text-xs text-zinc-500">
          {editing ? (
            <>
              <button
                type="button"
                onClick={onSaveEdit}
                className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-50 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                Save
              </button>
              <button
                type="button"
                onClick={onCancelEdit}
                className="rounded-full border border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setVisible((v) => !v)}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800"
                title={visible ? "Hide key" : "Show key"}
              >
                <span className="text-sm">{visible ? "🙈" : "👁"}</span>
              </button>

              <button
                type="button"
                onClick={onCopy}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800"
                title="Copy key"
              >
                <span className="text-sm">📋</span>
              </button>

              <button
                type="button"
                onClick={onStartEdit}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800"
                title="Rename"
              >
                <span className="text-sm">✎</span>
              </button>

              <button
                type="button"
                onClick={onDelete}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-300 text-red-600 hover:bg-red-50 dark:border-zinc-600 dark:hover:bg-red-900/30"
                title="Delete"
              >
                <span className="text-sm">🗑</span>
              </button>
            </>
          )}
        </div>
      </td>
    </tr>
  );
}