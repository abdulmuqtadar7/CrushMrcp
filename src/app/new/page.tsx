"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, GraduationCap } from "lucide-react";
import { Header } from "@/components/Header";
import { Disclaimer } from "@/components/Disclaimer";
import { SystemBadge } from "@/components/SystemBadge";
import { useAppStore } from "@/lib/store";
import { ALL_QUESTIONS, QUESTIONS_BY_SYSTEM, SYSTEMS } from "@/data/questions";
import { pickRandom } from "@/lib/utils";
import type { Difficulty, Mode, System } from "@/lib/types";

function NewBlockInner() {
  const router = useRouter();
  const search = useSearchParams();
  const startBlock = useAppStore((s) => s.startBlock);

  const initialSystem = search.get("system") as System | null;
  const [systems, setSystems] = useState<System[]>(
    initialSystem && SYSTEMS.includes(initialSystem) ? [initialSystem] : []
  );
  const [difficulties, setDifficulties] = useState<Difficulty[]>(["easy", "medium", "hard"]);
  const [mode, setMode] = useState<Mode>("tutor");
  const [count, setCount] = useState(20);

  const candidatePool = useMemo(() => {
    const sysList = systems.length === 0 ? SYSTEMS : systems;
    const pool = sysList.flatMap((s) => QUESTIONS_BY_SYSTEM[s] || []);
    return pool.filter((q) => difficulties.includes(q.difficulty));
  }, [systems, difficulties]);

  const maxCount = Math.min(60, candidatePool.length);
  const effectiveCount = Math.min(count, maxCount);

  const toggleSystem = (s: System) =>
    setSystems((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const toggleDiff = (d: Difficulty) =>
    setDifficulties((cur) => (cur.includes(d) ? cur.filter((x) => x !== d) : [...cur, d]));

  const start = () => {
    if (effectiveCount === 0) return;
    const picked = pickRandom(candidatePool, effectiveCount).map((q) => q.id);
    const durationSec = mode === "timed" ? effectiveCount * 90 : 0;
    const id = startBlock({
      mode,
      systems: systems.length === 0 ? SYSTEMS : systems,
      difficulties,
      questionIds: picked,
      durationSec,
    });
    router.push(`/quiz?id=${id}`);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      <Header />
      <main className="flex-1 mx-auto max-w-4xl w-full px-4 sm:px-6 py-8">
        <Link href="/" className="inline-flex items-center gap-1 text-sm mb-4" style={{ color: "var(--fg-soft)" }}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Build a new block</h1>
        <p className="mt-1 text-sm" style={{ color: "var(--fg-soft)" }}>
          Pick systems, difficulty and mode. {ALL_QUESTIONS.length} questions available.
        </p>

        <Section title="Mode">
          <div className="grid sm:grid-cols-2 gap-3">
            <ModeCard
              active={mode === "tutor"}
              onClick={() => setMode("tutor")}
              icon={<GraduationCap className="h-5 w-5" />}
              title="Tutor"
              desc="See explanation immediately after each answer."
            />
            <ModeCard
              active={mode === "timed"}
              onClick={() => setMode("timed")}
              icon={<Clock className="h-5 w-5" />}
              title="Timed"
              desc="Exam-style. 90 seconds per question, review at the end."
            />
          </div>
        </Section>

        <Section title="Systems" right={
          <div className="flex gap-2 text-xs">
            <button onClick={() => setSystems(SYSTEMS)} className="px-2 py-1 rounded-md hover:bg-[var(--bg-soft)]" style={{ color: "var(--fg-soft)" }}>
              All
            </button>
            <button onClick={() => setSystems([])} className="px-2 py-1 rounded-md hover:bg-[var(--bg-soft)]" style={{ color: "var(--fg-soft)" }}>
              Clear
            </button>
          </div>
        }>
          <div className="flex flex-wrap gap-2">
            {SYSTEMS.map((s) => {
              const active = systems.includes(s);
              return (
                <button
                  key={s}
                  onClick={() => toggleSystem(s)}
                  className="px-3 py-1.5 rounded-full border text-sm transition"
                  style={{
                    borderColor: active ? "var(--primary)" : "var(--border)",
                    background: active ? "var(--primary-soft)" : "var(--bg-elev)",
                    color: active ? "var(--primary)" : "var(--fg)",
                  }}
                >
                  {s} <span className="opacity-60">· {QUESTIONS_BY_SYSTEM[s]?.length ?? 0}</span>
                </button>
              );
            })}
          </div>
          {systems.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {systems.map((s) => (
                <SystemBadge key={s} system={s} />
              ))}
            </div>
          )}
        </Section>

        <Section title="Difficulty">
          <div className="flex flex-wrap gap-2">
            {(["easy", "medium", "hard"] as Difficulty[]).map((d) => {
              const active = difficulties.includes(d);
              return (
                <button
                  key={d}
                  onClick={() => toggleDiff(d)}
                  className="px-3 py-1.5 rounded-full border text-sm capitalize transition"
                  style={{
                    borderColor: active ? "var(--primary)" : "var(--border)",
                    background: active ? "var(--primary-soft)" : "var(--bg-elev)",
                    color: active ? "var(--primary)" : "var(--fg)",
                  }}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </Section>

        <Section title="Question count">
          <div className="flex items-center gap-4">
            <input
              type="range"
              min={1}
              max={Math.max(1, maxCount)}
              value={effectiveCount}
              onChange={(e) => setCount(parseInt(e.target.value))}
              className="flex-1 accent-indigo-500"
            />
            <div className="text-2xl font-bold tabular-nums w-14 text-right">{effectiveCount}</div>
          </div>
          <p className="text-xs mt-1" style={{ color: "var(--fg-soft)" }}>
            Up to {maxCount} based on current filters.
          </p>
        </Section>

        <div className="mt-8 flex items-center gap-3">
          <button
            onClick={start}
            disabled={effectiveCount === 0}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white font-medium shadow disabled:opacity-40"
            style={{ background: "linear-gradient(135deg, #4f46e5, #ec4899)" }}
          >
            Start block
            <ArrowRight className="h-4 w-4" />
          </button>
          <span className="text-sm" style={{ color: "var(--fg-soft)" }}>
            {mode === "timed" ? `${Math.round((effectiveCount * 90) / 60)} min total` : "Tutor mode · no timer"}
          </span>
        </div>

        <div className="mt-10">
          <Disclaimer compact />
        </div>
      </main>
    </div>
  );
}

function Section({
  title,
  children,
  right,
}: {
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold uppercase tracking-widest" style={{ color: "var(--fg-soft)" }}>
          {title}
        </h2>
        {right}
      </div>
      {children}
    </section>
  );
}

function ModeCard({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      className="text-left rounded-2xl border p-5 transition"
      style={{
        borderColor: active ? "var(--primary)" : "var(--border)",
        background: active ? "var(--primary-soft)" : "var(--bg-elev)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="h-9 w-9 rounded-xl flex items-center justify-center"
          style={{
            background: active ? "var(--primary)" : "var(--bg-soft)",
            color: active ? "white" : "var(--fg)",
          }}
        >
          {icon}
        </div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm" style={{ color: "var(--fg-soft)" }}>
            {desc}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function NewBlockPage() {
  return (
    <Suspense fallback={null}>
      <NewBlockInner />
    </Suspense>
  );
}
