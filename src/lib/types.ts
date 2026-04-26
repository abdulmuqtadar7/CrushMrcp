export type System =
  | "Cardiology"
  | "Clinical Science"
  | "Dermatology"
  | "Endocrinology"
  | "Gastroenterology"
  | "Geriatrics"
  | "Haematology"
  | "Infectious Diseases"
  | "Nephrology"
  | "Neurology"
  | "Ophthalmology"
  | "Pharmacology"
  | "Psychiatry"
  | "Respiratory"
  | "Rheumatology";

export type Difficulty = "easy" | "medium" | "hard";

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  system: System;
  topic: string;
  difficulty: Difficulty;
  stem: string;
  leadIn: string;
  options: Option[];
  correctOptionId: string;
  explanation: string;
  teachingPoints: string[];
  references?: string[];
}

export type Mode = "tutor" | "timed";

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string | null;
  flagged: boolean;
  strikedOptionIds: string[];
  timeSpentSec: number;
  isCorrect: boolean;
}

export interface QuizBlock {
  id: string;
  createdAt: number;
  mode: Mode;
  systems: System[];
  difficulties: Difficulty[];
  questionIds: string[];
  answers: Record<string, UserAnswer>;
  currentIndex: number;
  finished: boolean;
  durationSec: number;
}

export interface PerformanceStats {
  totalAnswered: number;
  correct: number;
  incorrect: number;
  omitted: number;
  bySystem: Record<string, { correct: number; total: number }>;
  byDifficulty: Record<string, { correct: number; total: number }>;
}
