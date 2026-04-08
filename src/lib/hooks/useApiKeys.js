import { useCallback, useEffect, useState } from "react";
import * as api from "@/lib/apiKeysClient";

export function useApiKeys() {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [creatingPlainKey, setCreatingPlainKey] = useState("");

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.listKeys();
      setKeys(data || []);
    } catch (e) {
      setError(e?.message || "Unknown error loading keys");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { reload(); }, [reload]);

  const create = useCallback(async ({ name, limitEnabled, limitValue }) => {
    setError("");
    setSuccessMessage("");
    setCreatingPlainKey("");
    const created = await api.createKey({
      name: name.trim(),
      ...(limitEnabled ? { limit: Number(limitValue) } : {}),
    });
    setKeys((prev) => [created, ...prev]);
    setSuccessMessage("API key created.");
    if (created?.plainKey) setCreatingPlainKey(created.plainKey);
    return created;
  }, []);

  const rename = useCallback(async (id, name) => {
    setError("");
    setSuccessMessage("");
    const updated = await api.updateKey(id, { name: name.trim() });
    setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, ...updated } : k)));
    setSuccessMessage("API key updated.");
  }, []);

  const remove = useCallback(async (id) => {
    setError("");
    setSuccessMessage("");
    await api.deleteKey(id);
    setKeys((prev) => prev.filter((k) => k.id !== id));
    setSuccessMessage("API key deleted.");
  }, []);

  return {
    keys,
    loading,
    error,
    successMessage,
    creatingPlainKey,
    setError,
    setSuccessMessage,
    reload,
    create,
    rename,
    remove,
  };
}