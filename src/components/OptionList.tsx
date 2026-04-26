"use client";

import { motion } from "framer-motion";
import { Check, X, MinusCircle } from "lucide-react";
import type { Option } from "@/lib/types";
import { cn } from "@/lib/utils";

interface Props {
  options: Option[];
  selected: string | null;
  correct?: string;
  revealed: boolean;
  strikedIds: string[];
  onSelect: (id: string) => void;
  onStrike: (id: string) => void;
}

export function OptionList({
  options,
  selected,
  correct,
  revealed,
  strikedIds,
  onSelect,
  onStrike,
}: Props) {
  return (
    <ul className="space-y-2.5">
      {options.map((opt, i) => {
        const isSelected = selected === opt.id;
        const isCorrect = revealed && correct === opt.id;
        const isWrongChosen = revealed && isSelected && correct !== opt.id;
        const isStriked = strikedIds.includes(opt.id);
        return (
          <motion.li
            key={opt.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.18 }}
          >
            <div className="flex items-start gap-2 group">
              <button
                onClick={() => !revealed && onSelect(opt.id)}
                disabled={revealed}
                className={cn(
                  "flex-1 text-left rounded-xl border px-4 py-3 transition-all flex items-start gap-3",
                  isStriked && "opacity-40 line-through"
                )}
                style={{
                  borderColor: isCorrect
                    ? "var(--success)"
                    : isWrongChosen
                    ? "var(--danger)"
                    : isSelected
                    ? "var(--primary)"
                    : "var(--border)",
                  background: isCorrect
                    ? "color-mix(in oklab, var(--success) 12%, var(--bg-elev))"
                    : isWrongChosen
                    ? "color-mix(in oklab, var(--danger) 12%, var(--bg-elev))"
                    : isSelected
                    ? "var(--primary-soft)"
                    : "var(--bg-elev)",
                }}
              >
                <span
                  className="flex-shrink-0 h-7 w-7 rounded-full border flex items-center justify-center font-semibold text-sm"
                  style={{
                    borderColor: isCorrect
                      ? "var(--success)"
                      : isWrongChosen
                      ? "var(--danger)"
                      : isSelected
                      ? "var(--primary)"
                      : "var(--border)",
                    color: isCorrect
                      ? "var(--success)"
                      : isWrongChosen
                      ? "var(--danger)"
                      : isSelected
                      ? "var(--primary)"
                      : "var(--fg)",
                  }}
                >
                  {opt.id}
                </span>
                <span className="text-pretty leading-relaxed">{opt.text}</span>
                {revealed && isCorrect && (
                  <Check className="ml-auto h-5 w-5 flex-shrink-0" style={{ color: "var(--success)" }} />
                )}
                {revealed && isWrongChosen && (
                  <X className="ml-auto h-5 w-5 flex-shrink-0" style={{ color: "var(--danger)" }} />
                )}
              </button>
              {!revealed && (
                <button
                  onClick={() => onStrike(opt.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-[var(--bg-soft)] transition-opacity"
                  title="Strike out"
                >
                  <MinusCircle className="h-4 w-4" style={{ color: "var(--fg-soft)" }} />
                </button>
              )}
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
