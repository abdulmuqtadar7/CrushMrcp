"use client";

import { AlertTriangle } from "lucide-react";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className="flex items-start gap-3 rounded-xl border p-3 sm:p-4"
      style={{
        borderColor: "var(--border)",
        background: "var(--bg-soft)",
      }}
      role="note"
    >
      <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "var(--warn)" }} />
      <div className="text-sm leading-relaxed" style={{ color: "var(--fg-soft)" }}>
        <strong style={{ color: "var(--fg)" }}>Educational use only.</strong>{" "}
        All questions, explanations, and teaching points in CrushMrcp are{" "}
        <strong>original AI-authored content</strong> written in the style of MRCP Part 1
        for self-study and learning. They are <strong>not</strong> drawn from Passmedicine,
        Pastest, BMJ OnExamination, or any licensed bank.
        {!compact && (
          <>
            {" "}This material has not been clinically reviewed and{" "}
            <strong>must be verified by a qualified clinician</strong> before being used
            for actual examination preparation, patient care, or clinical decision-making.
          </>
        )}
      </div>
    </div>
  );
}
