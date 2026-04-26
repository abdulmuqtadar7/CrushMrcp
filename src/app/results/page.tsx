"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, RefreshCw, Plus, CheckCircle2, XCircle, MinusCircle, Flag } from "lucide-react";
import { Header } from "@/components/Header";
import { OptionList } from "@/components/OptionList";
import { ExplanationCard } from "@/components/ExplanationCard";
import { SystemBadge } from "@/components/SystemBadge";
import { useAppStore } from "@/lib/store";
import { QUESTIONS_BY_ID } from "@/data/questions";
import { blockStats } from "@/lib/utils";

export default function ResultsPage() {
  const [blockId, setBlockId] = useState<string>("");
  const block = useAppStore((s) => s.blocks[blockId]);

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      setBlockId(new URLSearchParams(window.location.search).get("id") ?? "");
    }
    setHydrated(true);
  }, []);

  const stats = useMemo(
    () => (block ? blockStats(block, QUESTIONS_BY_ID) : null),
    [block]
  );

  const total = block?.questionIds.length ?? 0;
  const accuracy = stats && stats.correct + stats.incorrect > 0
    ? Math.round((stats.correct / (stats.correct + stats.incorrect)) * 100)
    : 0;

  if (!hydrated) {
    return <div className="min-h-screen" style={{ background: "var(--bg)" }} />;
  }
  if (!block || !stats) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
        <Header />
        <main className="flex-1 flex items-center justify-center p-8">
          <p>Block not found.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      <Header />
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8">
        <Link href="/" className="inline-flex items-center gap-1 text-sm mb-4" style={{ color: "var(--fg-soft)" }}>
          <ArrowLeft className="h-4 w-4" />
          Dashboard
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border p-6 sm:p-10 relative overflow-hidden"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(60% 60% at 0% 0%, rgba(99,102,241,0.16), transparent), radial-gradient(50% 50% at 100% 100%, rgba(34,197,94,0.14), transparent)",
            }}
          />
          <div className="text-sm" style={{ color: "var(--fg-soft)" }}>
            Block complete · {block.mode === "tutor" ? "Tutor" : "Timed"} · {total} questions
          </div>
          <h1 className="mt-2 text-4xl sm:text-6xl font-bold tracking-tight">
            {accuracy}<span className="text-2xl sm:text-3xl">%</span>
          </h1>
          <p className="mt-1" style={{ color: "var(--fg-soft)" }}>
            {stats.correct} of {stats.correct + stats.incorrect} answered correctly
          </p>
          <div className="mt-6 grid sm:grid-cols-3 gap-3">
            <Pill icon={<CheckCircle2 className="h-4 w-4" />} label="Correct" value={stats.correct} color="var(--success)" />
            <Pill icon={<XCircle className="h-4 w-4" />} label="Incorrect" value={stats.incorrect} color="var(--danger)" />
            <Pill icon={<MinusCircle className="h-4 w-4" />} label="Omitted" value={stats.omitted} color="var(--fg-soft)" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-white font-medium"
              style={{ background: "var(--primary)" }}
            >
              <Plus className="h-4 w-4" />
              New block
            </Link>
            <Link
              href={`/quiz?id=${block.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border font-medium"
              style={{ borderColor: "var(--border)" }}
            >
              <RefreshCw className="h-4 w-4" />
              Re-open
            </Link>
          </div>
        </motion.div>

        {Object.keys(stats.bySystem).length > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--fg-soft)" }}>
              Performance by system
            </h2>
            <div className="space-y-2">
              {Object.entries(stats.bySystem).map(([sys, v]) => {
                const pct = v.total ? Math.round((v.correct / v.total) * 100) : 0;
                return (
                  <div
                    key={sys}
                    className="rounded-xl border p-3 flex items-center gap-3"
                    style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
                  >
                    <span className="w-44 shrink-0 text-sm font-medium">{sys}</span>
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "var(--bg-soft)" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="h-full"
                        style={{ background: "var(--primary)" }}
                      />
                    </div>
                    <span className="w-16 text-sm text-right tabular-nums">
                      {v.correct}/{v.total}
                    </span>
                    <span className="w-12 text-sm text-right tabular-nums" style={{ color: "var(--fg-soft)" }}>
                      {pct}%
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <section className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--fg-soft)" }}>
            Review
          </h2>
          <div className="space-y-6">
            {block.questionIds.map((qid, i) => {
              const q = QUESTIONS_BY_ID[qid];
              if (!q) return null;
              const a = block.answers[qid];
              const isCorrect = !!a?.isCorrect;
              return (
                <div
                  key={qid}
                  className="rounded-2xl border p-5"
                  style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
                >
                  <div className="flex items-center gap-2 flex-wrap mb-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded" style={{ background: "var(--bg-soft)" }}>
                      Q{i + 1}
                    </span>
                    <SystemBadge system={q.system} />
                    <span className="text-xs" style={{ color: "var(--fg-soft)" }}>
                      {q.topic}
                    </span>
                    {a?.flagged && (
                      <Flag className="h-3.5 w-3.5" style={{ color: "var(--warn)" }} />
                    )}
                  </div>
                  <p className="text-sm sm:text-base whitespace-pre-line leading-relaxed">{q.stem}</p>
                  <p className="font-semibold mt-3">{q.leadIn}</p>
                  <div className="mt-3">
                    <OptionList
                      options={q.options}
                      selected={a?.selectedOptionId ?? null}
                      correct={q.correctOptionId}
                      revealed={true}
                      strikedIds={a?.strikedOptionIds ?? []}
                      onSelect={() => {}}
                      onStrike={() => {}}
                    />
                  </div>
                  <div className="mt-4">
                    <ExplanationCard
                      question={q}
                      isCorrect={isCorrect}
                      selected={a?.selectedOptionId ?? null}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

function Pill({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      className="flex items-center gap-2 rounded-xl border px-4 py-3"
      style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
    >
      <span style={{ color }}>{icon}</span>
      <span className="text-sm" style={{ color: "var(--fg-soft)" }}>
        {label}
      </span>
      <span className="ml-auto text-lg font-semibold tabular-nums">{value}</span>
    </div>
  );
}
