"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Difficulty,
  Mode,
  QuizBlock,
  System,
  UserAnswer,
} from "./types";

interface SettingsState {
  theme: "dark" | "light";
  highlightColor: string;
  showLabValues: boolean;
}

interface AppState {
  settings: SettingsState;
  blocks: Record<string, QuizBlock>;
  currentBlockId: string | null;
  notes: Record<string, string>;
  setTheme: (t: "dark" | "light") => void;
  toggleTheme: () => void;
  startBlock: (params: {
    mode: Mode;
    systems: System[];
    difficulties: Difficulty[];
    questionIds: string[];
    durationSec: number;
  }) => string;
  setCurrentBlock: (id: string | null) => void;
  recordAnswer: (blockId: string, answer: UserAnswer) => void;
  toggleFlag: (blockId: string, questionId: string) => void;
  toggleStrike: (blockId: string, questionId: string, optionId: string) => void;
  goToIndex: (blockId: string, index: number) => void;
  finishBlock: (blockId: string) => void;
  setNote: (questionId: string, note: string) => void;
  resetAll: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      settings: {
        theme: "dark",
        highlightColor: "#fde047",
        showLabValues: false,
      },
      blocks: {},
      currentBlockId: null,
      notes: {},
      setTheme: (t) =>
        set((s) => ({ settings: { ...s.settings, theme: t } })),
      toggleTheme: () =>
        set((s) => ({
          settings: {
            ...s.settings,
            theme: s.settings.theme === "dark" ? "light" : "dark",
          },
        })),
      startBlock: ({ mode, systems, difficulties, questionIds, durationSec }) => {
        const id = `blk_${Date.now().toString(36)}_${Math.random()
          .toString(36)
          .slice(2, 7)}`;
        const block: QuizBlock = {
          id,
          createdAt: Date.now(),
          mode,
          systems,
          difficulties,
          questionIds,
          answers: {},
          currentIndex: 0,
          finished: false,
          durationSec,
        };
        set((s) => ({
          blocks: { ...s.blocks, [id]: block },
          currentBlockId: id,
        }));
        return id;
      },
      setCurrentBlock: (id) => set({ currentBlockId: id }),
      recordAnswer: (blockId, answer) =>
        set((s) => {
          const blk = s.blocks[blockId];
          if (!blk) return s;
          const existing = blk.answers[answer.questionId];
          const merged: UserAnswer = {
            ...answer,
            flagged: existing?.flagged ?? answer.flagged,
            strikedOptionIds:
              existing?.strikedOptionIds ?? answer.strikedOptionIds,
          };
          return {
            blocks: {
              ...s.blocks,
              [blockId]: {
                ...blk,
                answers: { ...blk.answers, [answer.questionId]: merged },
              },
            },
          };
        }),
      toggleFlag: (blockId, questionId) =>
        set((s) => {
          const blk = s.blocks[blockId];
          if (!blk) return s;
          const a = blk.answers[questionId] ?? {
            questionId,
            selectedOptionId: null,
            flagged: false,
            strikedOptionIds: [],
            timeSpentSec: 0,
            isCorrect: false,
          };
          const next: UserAnswer = { ...a, flagged: !a.flagged };
          return {
            blocks: {
              ...s.blocks,
              [blockId]: {
                ...blk,
                answers: { ...blk.answers, [questionId]: next },
              },
            },
          };
        }),
      toggleStrike: (blockId, questionId, optionId) =>
        set((s) => {
          const blk = s.blocks[blockId];
          if (!blk) return s;
          const a = blk.answers[questionId] ?? {
            questionId,
            selectedOptionId: null,
            flagged: false,
            strikedOptionIds: [],
            timeSpentSec: 0,
            isCorrect: false,
          };
          const has = a.strikedOptionIds.includes(optionId);
          const next: UserAnswer = {
            ...a,
            strikedOptionIds: has
              ? a.strikedOptionIds.filter((x) => x !== optionId)
              : [...a.strikedOptionIds, optionId],
          };
          return {
            blocks: {
              ...s.blocks,
              [blockId]: {
                ...blk,
                answers: { ...blk.answers, [questionId]: next },
              },
            },
          };
        }),
      goToIndex: (blockId, index) =>
        set((s) => {
          const blk = s.blocks[blockId];
          if (!blk) return s;
          const i = Math.max(0, Math.min(blk.questionIds.length - 1, index));
          return {
            blocks: { ...s.blocks, [blockId]: { ...blk, currentIndex: i } },
          };
        }),
      finishBlock: (blockId) =>
        set((s) => {
          const blk = s.blocks[blockId];
          if (!blk) return s;
          return {
            blocks: {
              ...s.blocks,
              [blockId]: { ...blk, finished: true },
            },
          };
        }),
      setNote: (questionId, note) =>
        set((s) => ({ notes: { ...s.notes, [questionId]: note } })),
      resetAll: () =>
        set({
          blocks: {},
          currentBlockId: null,
          notes: {},
        }),
    }),
    {
      name: "crushmrcp-store",
      version: 1,
    }
  )
);
