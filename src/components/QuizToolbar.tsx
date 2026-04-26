"use client";

import { Flag, Highlighter, Calculator, FlaskConical, Grid3x3, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";
import { formatTime } from "@/lib/utils";

interface Props {
  index: number;
  total: number;
  flagged: boolean;
  highlightOn: boolean;
  remainingSec?: number | null;
  mode: "tutor" | "timed";
  onFlag: () => void;
  onHighlight: () => void;
  onCalc: () => void;
  onLabs: () => void;
  onNav: () => void;
  onPrev: () => void;
  onNext: () => void;
  onFinish: () => void;
  isLast: boolean;
}

export function QuizToolbar(p: Props) {
  return (
    <div
      className="sticky top-0 z-30 glass border-b"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto max-w-5xl px-3 sm:px-6 h-14 flex items-center gap-2 sm:gap-3">
        <button
          onClick={p.onNav}
          className="p-2 rounded-lg hover:bg-[var(--bg-soft)]"
          aria-label="Open navigator"
        >
          <Grid3x3 className="h-4 w-4" />
        </button>
        <div className="text-sm font-medium">
          Q {p.index + 1} <span style={{ color: "var(--fg-soft)" }}>/ {p.total}</span>
        </div>
        <div className="ml-auto flex items-center gap-1">
          {p.mode === "timed" && p.remainingSec != null && (
            <motion.div
              animate={{ scale: p.remainingSec < 60 ? [1, 1.05, 1] : 1 }}
              transition={{ duration: 1, repeat: p.remainingSec < 60 ? Infinity : 0 }}
              className="px-2.5 py-1 mr-1 sm:mr-2 rounded-md text-sm font-mono"
              style={{
                background: p.remainingSec < 60 ? "rgba(220,38,38,0.15)" : "var(--bg-soft)",
                color: p.remainingSec < 60 ? "var(--danger)" : "var(--fg)",
              }}
            >
              {formatTime(Math.max(0, p.remainingSec))}
            </motion.div>
          )}
          <ToolBtn active={p.flagged} onClick={p.onFlag} title="Flag question (F)">
            <Flag className="h-4 w-4" />
          </ToolBtn>
          <ToolBtn active={p.highlightOn} onClick={p.onHighlight} title="Highlighter (H)">
            <Highlighter className="h-4 w-4" />
          </ToolBtn>
          <ToolBtn onClick={p.onCalc} title="Calculator (C)">
            <Calculator className="h-4 w-4" />
          </ToolBtn>
          <ToolBtn onClick={p.onLabs} title="Lab values (L)">
            <FlaskConical className="h-4 w-4" />
          </ToolBtn>
        </div>
      </div>
      <div className="mx-auto max-w-5xl px-3 sm:px-6 pb-3 flex items-center gap-2">
        <button
          onClick={p.onPrev}
          disabled={p.index === 0}
          className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg hover:bg-[var(--bg-soft)] disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          Prev
        </button>
        {p.isLast ? (
          <button
            onClick={p.onFinish}
            className="ml-auto inline-flex items-center gap-1.5 text-sm px-3.5 py-1.5 rounded-lg text-white font-medium shadow"
            style={{ background: "var(--success)" }}
          >
            <Check className="h-4 w-4" />
            Finish block
          </button>
        ) : (
          <button
            onClick={p.onNext}
            className="ml-auto inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg text-white"
            style={{ background: "var(--primary)" }}
          >
            Next
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}

function ToolBtn({
  children,
  onClick,
  active,
  title,
}: {
  children: React.ReactNode;
  onClick: () => void;
  active?: boolean;
  title?: string;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="p-2 rounded-lg hover:bg-[var(--bg-soft)]"
      style={{
        background: active ? "var(--primary-soft)" : "transparent",
        color: active ? "var(--primary)" : "var(--fg)",
      }}
    >
      {children}
    </button>
  );
}
