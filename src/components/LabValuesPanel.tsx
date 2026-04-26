"use client";

import { motion, AnimatePresence } from "framer-motion";
import { LAB_VALUES } from "@/lib/labValues";
import { X, Search } from "lucide-react";
import { useMemo, useState } from "react";

export function LabValuesPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    if (!q.trim()) return LAB_VALUES;
    const ql = q.toLowerCase();
    return LAB_VALUES.map((c) => ({
      ...c,
      values: c.values.filter((v) => v.name.toLowerCase().includes(ql)),
    })).filter((c) => c.values.length > 0);
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full sm:w-[420px] flex flex-col border-l"
            style={{ background: "var(--bg-elev)", borderColor: "var(--border)" }}
          >
            <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: "var(--border)" }}>
              <div>
                <h2 className="font-semibold">Lab Values</h2>
                <p className="text-xs" style={{ color: "var(--fg-soft)" }}>
                  Reference ranges (UK adult)
                </p>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-[var(--bg-soft)]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-3 border-b" style={{ borderColor: "var(--border)" }}>
              <div className="relative">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--fg-soft)" }} />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search labs"
                  className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border outline-none focus:ring-2 focus:ring-indigo-500/40"
                  style={{ background: "var(--bg-soft)", borderColor: "var(--border)" }}
                />
              </div>
            </div>
            <div className="overflow-y-auto scrollbar-thin">
              {filtered.map((cat) => (
                <div key={cat.category} className="p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--fg-soft)" }}>
                    {cat.category}
                  </h3>
                  <div className="space-y-1">
                    {cat.values.map((v) => (
                      <div key={v.name} className="flex justify-between text-sm py-1.5 border-b last:border-0" style={{ borderColor: "var(--border)" }}>
                        <span>{v.name}</span>
                        <span className="font-mono" style={{ color: "var(--fg-soft)" }}>
                          {v.range} {v.units}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {filtered.length === 0 && (
                <p className="p-6 text-sm text-center" style={{ color: "var(--fg-soft)" }}>
                  No matches.
                </p>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
