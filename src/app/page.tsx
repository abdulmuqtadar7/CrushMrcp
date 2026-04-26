"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, BarChart3, Sparkles, Plus, Layers, ListChecks } from "lucide-react";
import { Header } from "@/components/Header";
import { Disclaimer } from "@/components/Disclaimer";
import { SystemBadge } from "@/components/SystemBadge";
import { useAppStore } from "@/lib/store";
import { ALL_QUESTIONS, QUESTIONS_BY_ID, QUESTIONS_BY_SYSTEM, SYSTEMS } from "@/data/questions";
import { blockStats, formatTimeLong } from "@/lib/utils";
import { useMemo } from "react";

export default function Home() {
  const blocks = useAppStore((s) => s.blocks);

  const overall = useMemo(() => {
    let correct = 0;
    let answered = 0;
    let total = 0;
    Object.values(blocks).forEach((b) => {
      total += b.questionIds.length;
      Object.values(b.answers).forEach((a) => {
        if (a.selectedOptionId !== null) {
          answered += 1;
          if (a.isCorrect) correct += 1;
        }
      });
    });
    return { correct, answered, total, accuracy: answered ? Math.round((correct / answered) * 100) : 0 };
  }, [blocks]);

  const recentBlocks = useMemo(
    () =>
      Object.values(blocks)
        .sort((a, b) => b.createdAt - a.createdAt)
        .slice(0, 4),
    [blocks]
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      <Header />
      <main className="flex-1 mx-auto max-w-7xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <Hero questionCount={ALL_QUESTIONS.length} systemCount={SYSTEMS.length} />

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <StatCard label="Questions answered" value={overall.answered} icon={<ListChecks className="h-5 w-5" />} />
          <StatCard
            label="Overall accuracy"
            value={`${overall.accuracy}%`}
            icon={<BarChart3 className="h-5 w-5" />}
            accent
          />
          <StatCard label="Question bank" value={ALL_QUESTIONS.length} icon={<BookOpen className="h-5 w-5" />} />
        </div>

        <section className="mt-12">
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold">Recent blocks</h2>
              <p className="text-sm" style={{ color: "var(--fg-soft)" }}>
                Pick up where you left off
              </p>
            </div>
            <Link
              href="/new"
              className="inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-lg text-white shadow"
              style={{ background: "var(--primary)" }}
            >
              <Plus className="h-4 w-4" />
              New block
            </Link>
          </div>
          {recentBlocks.length === 0 ? (
            <EmptyBlocks />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {recentBlocks.map((b) => {
                const stats = blockStats(b, QUESTIONS_BY_ID);
                const total = b.questionIds.length;
                return (
                  <Link
                    key={b.id}
                    href={b.finished ? `/results?id=${b.id}` : `/quiz?id=${b.id}`}
                    className="rounded-2xl border p-5 hover:shadow-lg transition-all flex flex-col gap-3"
                    style={{
                      borderColor: "var(--border)",
                      background: "var(--bg-elev)",
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm" style={{ color: "var(--fg-soft)" }}>
                          {new Date(b.createdAt).toLocaleString()}
                        </div>
                        <div className="font-semibold mt-0.5">
                          {b.mode === "tutor" ? "Tutor mode" : "Timed mode"} · {total} Qs
                        </div>
                      </div>
                      <span
                        className="text-xs px-2 py-1 rounded-full font-medium"
                        style={{
                          background: b.finished ? "var(--primary-soft)" : "var(--bg-soft)",
                          color: b.finished ? "var(--primary)" : "var(--fg-soft)",
                        }}
                      >
                        {b.finished ? "Review" : "Resume"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {b.systems.slice(0, 4).map((s) => (
                        <SystemBadge key={s} system={s} />
                      ))}
                      {b.systems.length > 4 && (
                        <span className="text-xs" style={{ color: "var(--fg-soft)" }}>
                          +{b.systems.length - 4}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <span style={{ color: "var(--success)" }}>{stats.correct} correct</span>
                      <span style={{ color: "var(--danger)" }}>{stats.incorrect} wrong</span>
                      <span style={{ color: "var(--fg-soft)" }}>{stats.omitted} omitted</span>
                      {b.mode === "timed" && (
                        <span className="ml-auto font-mono text-xs" style={{ color: "var(--fg-soft)" }}>
                          {formatTimeLong(b.durationSec)}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <section className="mt-12">
          <h2 className="text-xl font-semibold mb-4">Browse by system</h2>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {SYSTEMS.map((s, i) => {
              const qs = QUESTIONS_BY_SYSTEM[s] || [];
              return (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.025, duration: 0.25 }}
                >
                  <Link
                    href={`/new?system=${encodeURIComponent(s)}`}
                    className="block rounded-2xl border p-4 hover:shadow-md transition-all"
                    style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
                  >
                    <SystemBadge system={s} />
                    <div className="mt-3 text-2xl font-semibold">{qs.length}</div>
                    <div className="text-xs" style={{ color: "var(--fg-soft)" }}>
                      questions
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="mt-12">
          <Disclaimer />
        </section>
      </main>
      <footer className="border-t mt-12 py-6 text-center text-xs" style={{ borderColor: "var(--border)", color: "var(--fg-soft)" }}>
        CrushMrcp · Original AI-authored MRCP 1-style questions for educational use only · Not for clinical decision-making.
      </footer>
    </div>
  );
}

function Hero({ questionCount, systemCount }: { questionCount: number; systemCount: number }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border p-6 sm:p-10" style={{ borderColor: "var(--border)" }}>
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 0% 0%, rgba(99,102,241,0.18), transparent), radial-gradient(50% 50% at 100% 100%, rgba(236,72,153,0.16), transparent)",
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-2xl"
      >
        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
          <Sparkles className="h-3.5 w-3.5" />
          {questionCount}+ original questions across {systemCount} systems
        </span>
        <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-balance">
          Practice MRCP 1 like you mean it.
        </h1>
        <p className="mt-3 text-base sm:text-lg text-pretty" style={{ color: "var(--fg-soft)" }}>
          UWorld-style clinical vignettes, evidence-based explanations, and high-yield teaching
          points — built for serious candidates.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-medium shadow-lg"
            style={{ background: "linear-gradient(135deg, #4f46e5, #ec4899)" }}
          >
            Start a new block
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/performance"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border font-medium"
            style={{ borderColor: "var(--border)" }}
          >
            <Layers className="h-4 w-4" />
            View performance
          </Link>
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border p-5"
      style={{
        borderColor: "var(--border)",
        background: accent ? "var(--primary-soft)" : "var(--bg-elev)",
      }}
    >
      <div className="flex items-center gap-2 text-sm" style={{ color: accent ? "var(--primary)" : "var(--fg-soft)" }}>
        {icon}
        {label}
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight">{value}</div>
    </motion.div>
  );
}

function EmptyBlocks() {
  return (
    <div
      className="rounded-2xl border-2 border-dashed p-10 text-center"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="mx-auto h-12 w-12 rounded-2xl flex items-center justify-center mb-3" style={{ background: "var(--primary-soft)", color: "var(--primary)" }}>
        <Plus className="h-6 w-6" />
      </div>
      <p className="font-medium">No blocks yet</p>
      <p className="text-sm mt-1" style={{ color: "var(--fg-soft)" }}>
        Build your first block to start practising.
      </p>
    </div>
  );
}
