"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, AlertCircle, Info } from "lucide-react";

export interface ToastMessage {
  id: string;
  message: string;
  type?: "success" | "error" | "info";
}

let _addToast: ((msg: Omit<ToastMessage, "id">) => void) | null = null;

export function toast(message: string, type: ToastMessage["type"] = "success") {
  _addToast?.({ message, type });
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    _addToast = (msg) => {
      const id = Math.random().toString(36).slice(2);
      setToasts(prev => [...prev, { ...msg, id }]);
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id));
      }, 2800);
    };
    return () => { _addToast = null; };
  }, []);

  const remove = (id: string) => setToasts(prev => prev.filter(t => t.id !== id));

  const config = {
    success: { icon: CheckCircle2, color: "#10b981", bg: "rgba(16,185,129,0.12)", border: "rgba(16,185,129,0.3)" },
    error:   { icon: AlertCircle, color: "#ef4444", bg: "rgba(239,68,68,0.12)", border: "rgba(239,68,68,0.3)" },
    info:    { icon: Info, color: "#3b82f6", bg: "rgba(59,130,246,0.12)", border: "rgba(59,130,246,0.3)" },
  };

  return (
    <div className="fixed bottom-5 right-5 z-[200] flex flex-col gap-2" style={{ maxWidth: 320 }}>
      <AnimatePresence>
        {toasts.map(t => {
          const c = config[t.type || "success"];
          const Icon = c.icon;
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{ background: "#0f172a", border: `1px solid ${c.border}`, boxShadow: `0 4px 24px rgba(0,0,0,0.5)` }}
            >
              <Icon size={15} style={{ color: c.color, shrink: 0 }} />
              <span className="flex-1 text-sm" style={{ color: "#e2e8f0" }}>{t.message}</span>
              <button onClick={() => remove(t.id)}>
                <X size={13} style={{ color: "#475569" }} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
