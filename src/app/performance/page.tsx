"use client";

import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, CheckCircle2, XCircle, MinusCircle } from "lucide-react";
import { Header } from "@/components/Header";
import { useAppStore } from "@/lib/store";
import { QUESTIONS_BY_ID, SYSTEMS, QUESTIONS_BY_SYSTEM } from "@/data/questions";
import type { System } from "@/lib/types";

export default function PerformancePage() {
  const blocks = useAppStore((s) => s.blocks);

  const agg = useMemo(() => {
    const bySystem: Record<string, { correct: number; incorrect: number; omitted: number; total: number }> = {};
    SYSTEMS.forEach((s) => {
      bySystem[s] = { correct: 0, incorrect: 0, omitted: 0, total: QUESTIONS_BY_SYSTEM[s as System]?.length ?? 0 };
    });
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalOmitted = 0;
    let totalAttempted = 0;

    Object.values(blocks).forEach((b) => {
      b.questionIds.forEach((qid) => {
        const q = QUESTIONS_BY_ID[qid];
        if (!q) return;
        const a = b.answers[qid];
        const sys = q.system;
        bySystem[sys] = bySystem[sys] || { correct: 0, incorrect: 0, omitted: 0, total: 0 };
        if (!a || a.selectedOptionId === null) {
          bySystem[sys].omitted += 1;
          totalOmitted += 1;
        } else if (a.isCorrect) {
          bySystem[sys].correct += 1;
          totalCorrect += 1;
          totalAttempted += 1;
        } else {
          bySystem[sys].incorrect += 1;
          totalIncorrect += 1;
          totalAttempted += 1;
        }
      });
    });
    const accuracy = totalAttempted ? Math.round((totalCorrect / totalAttempted) * 100) : 0;
    return { bySystem, totalCorrect, totalIncorrect, totalOmitted, accuracy };
  }, [blocks]);

  const blockCount = Object.keys(blocks).length;

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      <Header />
      <main className="flex-1 mx-auto max-w-5xl w-full px-4 sm:px-6 py-8">
        <Link href="/" className="inline-flex items-center gap-1 text-sm mb-4" style={{ color: "var(--fg-soft)" }}>
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Performance</h1>
        <p className="text-sm mt-1" style={{ color: "var(--fg-soft)" }}>
          Aggregated across all your blocks ({blockCount}).
        </p>

        <div className="mt-6 grid sm:grid-cols-4 gap-3">
          <Stat label="Accuracy" value={`${agg.accuracy}%`} accent />
          <Stat label="Correct" value={agg.totalCorrect} icon={<CheckCircle2 className="h-4 w-4" />} color="var(--success)" />
          <Stat label="Incorrect" value={agg.totalIncorrect} icon={<XCircle className="h-4 w-4" />} color="var(--danger)" />
          <Stat label="Omitted" value={agg.totalOmitted} icon={<MinusCircle className="h-4 w-4" />} color="var(--fg-soft)" />
        </div>

        <section className="mt-8">
          <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--fg-soft)" }}>
            By system
          </h2>
          <div className="space-y-2">
            {SYSTEMS.map((s, i) => {
              const v = agg.bySystem[s];
              const attempted = v.correct + v.incorrect;
              const pct = attempted ? Math.round((v.correct / attempted) * 100) : 0;
              const coverage = v.total ? Math.round(((v.correct + v.incorrect) / v.total) * 100) : 0;
              return (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="rounded-xl border p-4 flex items-center gap-4"
                  style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
                >
                  <div className="w-44 shrink-0">
                    <div className="font-medium text-sm">{s}</div>
                    <div className="text-xs flex items-center gap-1" style={{ color: "var(--fg-soft)" }}>
                      <BookOpen className="h-3 w-3" /> {v.total} Qs · {coverage}% covered
                    </div>
                  </div>
                  <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--bg-soft)" }}>
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full"
                      style={{ background: "var(--primary)" }}
                    />
                  </div>
                  <div className="text-sm tabular-nums w-20 text-right">
                    {attempted ? `${v.correct}/${attempted}` : "—"}
                  </div>
                  <div className="text-sm tabular-nums w-12 text-right" style={{ color: "var(--fg-soft)" }}>
                    {attempted ? `${pct}%` : "—"}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

function Stat({
  label,
  value,
  icon,
  color,
  accent,
}: {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  color?: string;
  accent?: boolean;
}) {
  return (
    <div
      className="rounded-2xl border p-4"
      style={{
        borderColor: "var(--border)",
        background: accent ? "var(--primary-soft)" : "var(--bg-elev)",
      }}
    >
      <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold" style={{ color: accent ? "var(--primary)" : color ?? "var(--fg-soft)" }}>
        {icon}
        {label}
      </div>
      <div className="mt-1 text-2xl font-semibold tabular-nums">{value}</div>
    </div>
  );
}
