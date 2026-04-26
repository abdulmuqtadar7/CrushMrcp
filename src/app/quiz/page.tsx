"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Header } from "@/components/Header";
import { QuizToolbar } from "@/components/QuizToolbar";
import { OptionList } from "@/components/OptionList";
import { ExplanationCard } from "@/components/ExplanationCard";
import { LabValuesPanel } from "@/components/LabValuesPanel";
import { Calculator } from "@/components/Calculator";
import { Highlightable } from "@/components/Highlightable";
import { QuestionNavigator } from "@/components/QuestionNavigator";
import { SystemBadge } from "@/components/SystemBadge";
import { useAppStore } from "@/lib/store";
import { QUESTIONS_BY_ID } from "@/data/questions";

export default function QuizPage() {
  const router = useRouter();
  const [blockId, setBlockId] = useState<string>("");
  useEffect(() => {
    if (typeof window !== "undefined") {
      setBlockId(new URLSearchParams(window.location.search).get("id") ?? "");
    }
  }, []);

  const block = useAppStore((s) => s.blocks[blockId]);
  const recordAnswer = useAppStore((s) => s.recordAnswer);
  const toggleFlag = useAppStore((s) => s.toggleFlag);
  const toggleStrike = useAppStore((s) => s.toggleStrike);
  const goToIndex = useAppStore((s) => s.goToIndex);
  const finishBlock = useAppStore((s) => s.finishBlock);

  const [hydrated, setHydrated] = useState(false);
  useEffect(() => setHydrated(true), []);

  const [showLabs, setShowLabs] = useState(false);
  const [showCalc, setShowCalc] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [highlightOn, setHighlightOn] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    if (!hydrated || !block) return;
    if (block.mode !== "timed") {
      setRemaining(null);
      return;
    }
    const start = block.createdAt;
    const tick = () => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const rem = block.durationSec - elapsed;
      setRemaining(rem);
      if (rem <= 0 && !block.finished) {
        finishBlock(block.id);
        router.push(`/results?id=${block.id}`);
      }
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [hydrated, block, finishBlock, router]);

  const idx = block?.currentIndex ?? 0;
  const qid = block?.questionIds[idx];
  const question = qid ? QUESTIONS_BY_ID[qid] : undefined;
  const answer = qid ? block?.answers[qid] : undefined;
  const revealed = block?.mode === "tutor" && !!answer?.selectedOptionId;

  useEffect(() => {
    startedAt.current = Date.now();
  }, [qid]);

  const onSelect = (optId: string) => {
    if (!block || !question) return;
    const timeSpentSec = Math.floor((Date.now() - startedAt.current) / 1000);
    recordAnswer(block.id, {
      questionId: question.id,
      selectedOptionId: optId,
      flagged: answer?.flagged ?? false,
      strikedOptionIds: answer?.strikedOptionIds ?? [],
      timeSpentSec,
      isCorrect: optId === question.correctOptionId,
    });
  };

  const goNext = () => {
    if (!block) return;
    if (idx < block.questionIds.length - 1) {
      goToIndex(block.id, idx + 1);
    }
  };
  const goPrev = () => {
    if (!block) return;
    if (idx > 0) goToIndex(block.id, idx - 1);
  };
  const onFinish = () => {
    if (!block) return;
    finishBlock(block.id);
    router.push(`/results?id=${block.id}`);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key.toLowerCase() === "f") {
        if (block && qid) toggleFlag(block.id, qid);
      }
      else if (e.key.toLowerCase() === "h") setHighlightOn((v) => !v);
      else if (e.key.toLowerCase() === "c") setShowCalc((v) => !v);
      else if (e.key.toLowerCase() === "l") setShowLabs((v) => !v);
      else if (e.key.toLowerCase() === "n") setShowNav((v) => !v);
      else if (["1", "2", "3", "4", "5"].includes(e.key) && question && !revealed) {
        const opt = question.options[parseInt(e.key) - 1];
        if (opt) onSelect(opt.id);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block, qid, question, revealed]);

  const correctMap = useMemo(() => {
    if (!block) return {};
    const m: Record<string, boolean> = {};
    Object.values(block.answers).forEach((a) => {
      m[a.questionId] = a.isCorrect;
    });
    return m;
  }, [block]);

  if (!hydrated) {
    return <div className="min-h-screen" style={{ background: "var(--bg)" }} />;
  }
  if (!block) {
    return (
      <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
        <Header />
        <main className="flex-1 flex items-center justify-center text-center p-8">
          <div>
            <p className="text-lg font-semibold">Block not found</p>
            <p className="text-sm mt-1" style={{ color: "var(--fg-soft)" }}>
              The block may have been cleared. Start a new one from the dashboard.
            </p>
          </div>
        </main>
      </div>
    );
  }
  if (!question) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg)" }}>
      <QuizToolbar
        index={idx}
        total={block.questionIds.length}
        flagged={!!answer?.flagged}
        highlightOn={highlightOn}
        remainingSec={remaining}
        mode={block.mode}
        onFlag={() => toggleFlag(block.id, question.id)}
        onHighlight={() => setHighlightOn((v) => !v)}
        onCalc={() => setShowCalc(true)}
        onLabs={() => setShowLabs(true)}
        onNav={() => setShowNav(true)}
        onPrev={goPrev}
        onNext={goNext}
        onFinish={onFinish}
        isLast={idx === block.questionIds.length - 1}
      />
      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="space-y-5"
          >
            <div className="flex items-center gap-2 flex-wrap">
              <SystemBadge system={question.system} />
              <span className="text-xs" style={{ color: "var(--fg-soft)" }}>
                {question.topic} · <span className="capitalize">{question.difficulty}</span>
              </span>
            </div>
            <Highlightable
              text={question.stem}
              enabled={highlightOn}
              className="text-base sm:text-lg leading-relaxed text-pretty whitespace-pre-line"
            />
            <p className="font-semibold text-base sm:text-lg">{question.leadIn}</p>
            <OptionList
              options={question.options}
              selected={answer?.selectedOptionId ?? null}
              correct={revealed ? question.correctOptionId : undefined}
              revealed={revealed}
              strikedIds={answer?.strikedOptionIds ?? []}
              onSelect={onSelect}
              onStrike={(id) => toggleStrike(block.id, question.id, id)}
            />
            {revealed && (
              <ExplanationCard
                question={question}
                isCorrect={!!answer?.isCorrect}
                selected={answer?.selectedOptionId ?? null}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <LabValuesPanel open={showLabs} onClose={() => setShowLabs(false)} />
      <Calculator open={showCalc} onClose={() => setShowCalc(false)} />
      <QuestionNavigator
        open={showNav}
        onClose={() => setShowNav(false)}
        block={block}
        onJump={(i) => goToIndex(block.id, i)}
        correctMap={correctMap}
      />
    </div>
  );
}
