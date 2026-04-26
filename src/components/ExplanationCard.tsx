"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Lightbulb, BookOpen } from "lucide-react";
import type { Question } from "@/lib/types";

interface Props {
  question: Question;
  isCorrect: boolean;
  selected: string | null;
}

export function ExplanationCard({ question, isCorrect, selected }: Props) {
  const correct = question.options.find((o) => o.id === question.correctOptionId);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border overflow-hidden"
      style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
    >
      <div
        className="px-5 py-4 flex items-center gap-3"
        style={{
          background: isCorrect
            ? "color-mix(in oklab, var(--success) 14%, transparent)"
            : selected
            ? "color-mix(in oklab, var(--danger) 14%, transparent)"
            : "var(--bg-soft)",
        }}
      >
        {isCorrect ? (
          <CheckCircle2 className="h-6 w-6" style={{ color: "var(--success)" }} />
        ) : (
          <XCircle className="h-6 w-6" style={{ color: "var(--danger)" }} />
        )}
        <div>
          <div className="font-semibold">
            {isCorrect ? "Correct" : selected ? "Incorrect" : "Omitted"}
          </div>
          <div className="text-sm" style={{ color: "var(--fg-soft)" }}>
            Correct answer: <strong>{correct?.id}</strong> — {correct?.text}
          </div>
        </div>
      </div>
      <div className="p-5 space-y-5">
        <section>
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="h-4 w-4" style={{ color: "var(--fg-soft)" }} />
            <h3 className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
              Explanation
            </h3>
          </div>
          <p className="leading-relaxed text-pretty whitespace-pre-line">{question.explanation}</p>
        </section>
        <section>
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="h-4 w-4" style={{ color: "var(--warn)" }} />
            <h3 className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
              Teaching points
            </h3>
          </div>
          <ul className="space-y-1.5">
            {question.teachingPoints.map((tp, i) => (
              <li key={i} className="flex gap-2 text-sm">
                <span style={{ color: "var(--primary)" }}>•</span>
                <span className="leading-relaxed">{tp}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </motion.div>
  );
}
