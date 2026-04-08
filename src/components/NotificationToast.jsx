"use client";

import { useEffect } from "react";

export default function NotificationToast({
  message,
  open,
  onClose,
  durationMs = 1500,
  variant = "success", // "success" | "error"
}) {
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => onClose?.(), durationMs);
    return () => window.clearTimeout(t);
  }, [open, durationMs, onClose]);

  if (!open) return null;

  const isError = variant === "error";
  const bgClass = isError ? "bg-red-500" : "bg-emerald-500";
  const icon = isError ? "✕" : "✓";

  return (
    <div
      className={`fixed top-6 left-1/2 z-50 -translate-x-1/2 rounded-full ${bgClass} px-4 py-2 text-sm font-medium text-white shadow-lg`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        <span aria-hidden className="text-base leading-none">
          {icon}
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}