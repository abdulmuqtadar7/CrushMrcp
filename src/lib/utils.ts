import { clsx, type ClassValue } from "clsx";
import type { Question, QuizBlock, System } from "./types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function shuffle<T>(arr: T[], seed?: number): T[] {
  const a = [...arr];
  let s = seed ?? Math.floor(Math.random() * 1e9);
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

export function formatTimeLong(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (h > 0) {
    return `${h}h ${m}m ${s}s`;
  }
  return `${m}m ${s}s`;
}

export function blockStats(block: QuizBlock, byId: Record<string, Question>) {
  let correct = 0;
  let incorrect = 0;
  let omitted = 0;
  const bySystem: Record<string, { correct: number; total: number }> = {};
  const byDifficulty: Record<string, { correct: number; total: number }> = {};

  for (const qid of block.questionIds) {
    const q = byId[qid];
    if (!q) continue;
    const ans = block.answers[qid];
    const sys = q.system;
    const diff = q.difficulty;
    bySystem[sys] = bySystem[sys] || { correct: 0, total: 0 };
    byDifficulty[diff] = byDifficulty[diff] || { correct: 0, total: 0 };
    bySystem[sys].total += 1;
    byDifficulty[diff].total += 1;

    if (!ans || ans.selectedOptionId === null) {
      omitted += 1;
      continue;
    }
    if (ans.isCorrect) {
      correct += 1;
      bySystem[sys].correct += 1;
      byDifficulty[diff].correct += 1;
    } else {
      incorrect += 1;
    }
  }

  return { correct, incorrect, omitted, bySystem, byDifficulty };
}

export function pickRandom<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  while (copy.length > 0 && out.length < n) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

export const SYSTEM_COLORS: Record<System, string> = {
  Cardiology: "from-rose-500 to-red-600",
  "Clinical Science": "from-violet-500 to-purple-600",
  Dermatology: "from-amber-500 to-orange-600",
  Endocrinology: "from-emerald-500 to-teal-600",
  Gastroenterology: "from-yellow-500 to-amber-600",
  Geriatrics: "from-slate-500 to-zinc-600",
  Haematology: "from-red-500 to-pink-600",
  "Infectious Diseases": "from-lime-500 to-green-600",
  Nephrology: "from-sky-500 to-cyan-600",
  Neurology: "from-indigo-500 to-blue-600",
  Ophthalmology: "from-cyan-500 to-blue-600",
  Pharmacology: "from-fuchsia-500 to-pink-600",
  Psychiatry: "from-purple-500 to-indigo-600",
  Respiratory: "from-blue-500 to-sky-600",
  Rheumatology: "from-orange-500 to-rose-600",
};
