"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Flag } from "lucide-react";
import type { QuizBlock } from "@/lib/types";

interface Props {
  open: boolean;
  onClose: () => void;
  block: QuizBlock;
  onJump: (index: number) => void;
  isReview?: boolean;
  correctMap?: Record<string, boolean>;
}

export function QuestionNavigator({ open, onClose, block, onJump, isReview, correctMap }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
            className="fixed left-0 top-0 bottom-0 z-50 w-full sm:w-[380px] flex flex-col border-r"
            style={{ background: "var(--bg-elev)", borderColor: "var(--border)" }}
          >
            <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: "var(--border)" }}>
              <div>
                <h2 className="font-semibold">Question Navigator</h2>
                <p className="text-xs" style={{ color: "var(--fg-soft)" }}>
                  {block.questionIds.length} questions in this block
                </p>
              </div>
              <button onClick={onClose} className="p-2 rounded-lg hover:bg-[var(--bg-soft)]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-3 grid grid-cols-5 gap-2 scrollbar-thin">
              {block.questionIds.map((qid, i) => {
                const a = block.answers[qid];
                const answered = !!a?.selectedOptionId;
                const flagged = !!a?.flagged;
                const isCurrent = i === block.currentIndex;
                let bg = "var(--bg-soft)";
                const fg = "var(--fg)";
                let border = "var(--border)";
                if (isReview && correctMap) {
                  if (correctMap[qid]) {
                    bg = "rgba(34,197,94,0.15)";
                    border = "rgba(34,197,94,0.5)";
                  } else if (a?.selectedOptionId) {
                    bg = "rgba(248,113,113,0.15)";
                    border = "rgba(248,113,113,0.5)";
                  }
                } else if (answered) {
                  bg = "var(--primary-soft)";
                  border = "color-mix(in oklab, var(--primary) 50%, transparent)";
                }
                if (isCurrent) {
                  border = "var(--primary)";
                }
                return (
                  <button
                    key={qid}
                    onClick={() => {
                      onJump(i);
                      onClose();
                    }}
                    className="relative aspect-square rounded-lg border text-sm font-medium hover:opacity-90"
                    style={{ background: bg, borderColor: border, color: fg }}
                  >
                    {i + 1}
                    {flagged && (
                      <Flag className="absolute top-0.5 right-0.5 h-3 w-3" style={{ color: "var(--warn)" }} />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
