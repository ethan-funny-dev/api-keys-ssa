"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import NotificationToast from "@/components/NotificationToast";
import CreateApiKeyModal from "@/components/CreateApiKeyModal";
import ApiKeysCard from "@/components/api-keys/ApiKeysCard";
import { useApiKeys } from "@/lib/hooks/useApiKeys";

export default function DashboardPage() {
  const {
    keys,
    loading,
    error,
    successMessage,
    setError,
    setSuccessMessage,
    create,
    rename,
    remove,
  } = useApiKeys();

  const [editingId, setEditingId] = useState(null);
  const [editingName, setEditingName] = useState("");

  // Create modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [modalName, setModalName] = useState("");
  const [limitEnabled, setLimitEnabled] = useState(false);
  const [limitValue, setLimitValue] = useState("1000");

  function startEdit(key) {
    setEditingId(key.id);
    setEditingName(key.name);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingName("");
  }

  async function saveEdit(id) {
    const nextName = editingName.trim();
    if (!nextName) {
      setError("Name is required");
      return;
    }

    try {
      await rename(id, nextName);
      cancelEdit();
    } catch (e) {
      setError(e?.message ?? "Unknown error updating key");
    }
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this API key? This cannot be undone."
    );
    if (!confirmDelete) return;

    try {
      await remove(id);
    } catch (e) {
      setError(e?.message ?? "Unknown error deleting key");
    }
  }

  function closeCreateModal() {
    setIsCreateModalOpen(false);
    setModalName("");
    setLimitEnabled(false);
    setLimitValue("1000");
  }

  async function handleCreate(e) {
    e?.preventDefault?.();

    const finalName = (modalName || "").trim();
    if (!finalName) {
      setError("Name is required");
      return;
    }

    try {
      await create({ name: finalName, limitEnabled, limitValue });
      closeCreateModal();
    } catch (e) {
      setError(e?.message ?? "Unknown error creating key");
    }
  }

  async function copyKeyToClipboard(key) {
    const toCopy = key.fullKey ?? key.prefix ?? "";
    if (!toCopy) return;

    try {
      await navigator.clipboard.writeText(toCopy);
      setSuccessMessage(`Copied "${key.name}"`);
    } catch {
      setError("Copy failed");
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex max-w-6xl">
        <Sidebar />

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {/* Top bar */}
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-wide text-zinc-500">
                Pages / Overview
              </div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Overview
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Operational
              </span>
              <div className="hidden items-center gap-2 text-zinc-400 sm:flex">
                <div className="h-8 w-8 rounded-full border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900" />
                <div className="h-8 w-8 rounded-full border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900" />
                <div className="h-8 w-8 rounded-full border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900" />
              </div>
            </div>
          </div>

          {/* Gradient plan card (unchanged) */}
          <section className="mb-8 overflow-hidden rounded-2xl bg-gradient-to-r from-fuchsia-600 via-purple-600 to-sky-500 p-[1px] shadow-lg">
            <div className="flex flex-col justify-between gap-6 rounded-[1.1rem] bg-gradient-to-r from-fuchsia-700/90 via-purple-700/90 to-sky-600/90 px-6 py-6 text-white sm:flex-row sm:items-center sm:px-8 sm:py-7">
              <div>
                <div className="mb-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wide">
                  Current plan
                </div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Researcher
                </h2>
                <p className="mt-1 text-sm text-fuchsia-100/90">
                  Powerful research tools with generous API limits.
                </p>
              </div>

              <div className="w-full max-w-xs space-y-3">
                <div className="flex items-center justify-between text-xs font-medium text-fuchsia-100/90">
                  <span className="inline-flex items-center gap-1">
                    API limit <span className="text-[10px] opacity-75">ⓘ</span>
                  </span>
                  <span>24 / 1,000 Requests</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-fuchsia-950/40">
                  <div className="h-full w-[12%] rounded-full bg-gradient-to-r from-emerald-300 via-emerald-200 to-lime-200 shadow-sm" />
                </div>
                <button className="inline-flex w-full items-center justify-center rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-fuchsia-700 shadow-sm transition hover:bg-white">
                  Manage plan
                </button>
              </div>
            </div>
          </section>

          {/* API Keys (now extracted) */}
          <ApiKeysCard
            keys={keys}
            loading={loading}
            editingId={editingId}
            editingName={editingName}
            setEditingName={setEditingName}
            onStartEdit={startEdit}
            onCancelEdit={cancelEdit}
            onSaveEdit={saveEdit}
            onDelete={handleDelete}
            onCopy={copyKeyToClipboard}
            onOpenCreate={() => setIsCreateModalOpen(true)}
          />
        </main>
      </div>

      <CreateApiKeyModal
        open={isCreateModalOpen}
        modalName={modalName}
        setModalName={setModalName}
        limitEnabled={limitEnabled}
        setLimitEnabled={setLimitEnabled}
        limitValue={limitValue}
        setLimitValue={setLimitValue}
        onCancel={closeCreateModal}
        onCreate={handleCreate}
      />

      <NotificationToast
        open={Boolean(successMessage)}
        message={successMessage}
        variant="success"
        onClose={() => setSuccessMessage("")}
      />
      <NotificationToast
        open={Boolean(error)}
        message={error}
        variant="error"
        onClose={() => setError("")}
      />
    </div>
  );
}