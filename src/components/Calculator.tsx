"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { X } from "lucide-react";

const KEYS = [
  ["7", "8", "9", "/"],
  ["4", "5", "6", "*"],
  ["1", "2", "3", "-"],
  ["0", ".", "=", "+"],
];

export function Calculator({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");

  const press = (k: string) => {
    if (k === "=") {
      try {
        if (!/^[\d+\-*/().\s]+$/.test(expr)) {
          setResult("err");
          return;
        }
        const r = Function(`"use strict"; return (${expr})`)();
        setResult(String(r));
      } catch {
        setResult("err");
      }
      return;
    }
    setExpr((e) => e + k);
  };

  const clear = () => {
    setExpr("");
    setResult("");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          drag
          dragMomentum={false}
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="fixed bottom-6 right-6 z-50 w-72 rounded-2xl border shadow-2xl select-none"
          style={{ background: "var(--bg-elev)", borderColor: "var(--border)" }}
        >
          <div className="flex items-center justify-between p-2 cursor-grab active:cursor-grabbing">
            <span className="text-xs font-medium px-2" style={{ color: "var(--fg-soft)" }}>
              Calculator
            </span>
            <button onClick={onClose} className="p-1.5 rounded-md hover:bg-[var(--bg-soft)]">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="px-3 pb-2">
            <div
              className="rounded-lg p-3 font-mono text-right"
              style={{ background: "var(--bg-soft)" }}
            >
              <div className="text-xs h-4 truncate" style={{ color: "var(--fg-soft)" }}>
                {expr || "\u00A0"}
              </div>
              <div className="text-2xl font-semibold truncate">{result || "0"}</div>
            </div>
            <div className="grid grid-cols-4 gap-1 mt-2">
              <button
                onClick={clear}
                className="col-span-4 py-2 text-sm rounded-lg hover:bg-[var(--bg-soft)] border"
                style={{ borderColor: "var(--border)" }}
              >
                Clear
              </button>
              {KEYS.flat().map((k) => (
                <button
                  key={k}
                  onClick={() => press(k)}
                  className="py-2.5 text-sm font-medium rounded-lg hover:bg-[var(--bg-soft)] border"
                  style={{ borderColor: "var(--border)" }}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
