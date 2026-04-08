"use client";

import ApiKeysRow from "@/components/api-keys/ApiKeysRow";

function formatDate(value) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString();
}

export default function ApiKeysTable({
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
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
        <thead>
          <tr className="bg-zinc-50 text-xs text-zinc-500 dark:bg-zinc-900/40">
            <th className="border-b border-zinc-200 px-5 py-2 font-medium dark:border-zinc-800">
              Name
            </th>
            <th className="border-b border-zinc-200 px-5 py-2 font-medium dark:border-zinc-800">
              Usage
            </th>
            <th className="border-b border-zinc-200 px-5 py-2 font-medium dark:border-zinc-800">
              Key
            </th>
            <th className="border-b border-zinc-200 px-5 py-2 font-medium dark:border-zinc-800">
              Created
            </th>
            <th className="border-b border-zinc-200 px-5 py-2 font-medium dark:border-zinc-800">
              Last used
            </th>
            <th className="border-b border-zinc-200 px-5 py-2 text-right font-medium dark:border-zinc-800">
              Options
            </th>
          </tr>
        </thead>

        <tbody>
          {keys.length === 0 && !loading ? (
            <tr>
              <td
                colSpan={6}
                className="px-5 py-6 text-sm text-zinc-500 dark:text-zinc-400"
              >
                No API keys yet. Create your first key above.
              </td>
            </tr>
          ) : (
            keys.map((key, idx) => (
              <ApiKeysRow
                key={key.id}
                apiKey={key}
                idx={idx}
                editing={editingId === key.id}
                editingName={editingName}
                setEditingName={setEditingName}
                onStartEdit={() => onStartEdit(key)}
                onCancelEdit={onCancelEdit}
                onSaveEdit={() => onSaveEdit(key.id)}
                onDelete={() => onDelete(key.id)}
                onCopy={() => onCopy(key)}
                formatDate={formatDate}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}