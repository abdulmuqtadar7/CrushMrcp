import type { Question, System } from "@/lib/types";
import { cardiology } from "./cardiology";
import { clinicalScience } from "./clinical-science";
import { dermatology } from "./dermatology";
import { endocrinology } from "./endocrinology";
import { gastroenterology } from "./gastroenterology";
import { geriatrics } from "./geriatrics";
import { haematology } from "./haematology";
import { infectiousDiseases } from "./infectious-diseases";
import { nephrology } from "./nephrology";
import { neurology } from "./neurology";
import { ophthalmology } from "./ophthalmology";
import { pharmacology } from "./pharmacology";
import { psychiatry } from "./psychiatry";
import { respiratory } from "./respiratory";
import { rheumatology } from "./rheumatology";

export const ALL_QUESTIONS: Question[] = [
  ...cardiology,
  ...clinicalScience,
  ...dermatology,
  ...endocrinology,
  ...gastroenterology,
  ...geriatrics,
  ...haematology,
  ...infectiousDiseases,
  ...nephrology,
  ...neurology,
  ...ophthalmology,
  ...pharmacology,
  ...psychiatry,
  ...respiratory,
  ...rheumatology,
];

export const QUESTIONS_BY_ID: Record<string, Question> = ALL_QUESTIONS.reduce(
  (acc, q) => {
    acc[q.id] = q;
    return acc;
  },
  {} as Record<string, Question>
);

export const QUESTIONS_BY_SYSTEM: Record<System, Question[]> =
  ALL_QUESTIONS.reduce((acc, q) => {
    if (!acc[q.system]) acc[q.system] = [];
    acc[q.system].push(q);
    return acc;
  }, {} as Record<System, Question[]>);

export const SYSTEMS: System[] = [
  "Cardiology",
  "Clinical Science",
  "Dermatology",
  "Endocrinology",
  "Gastroenterology",
  "Geriatrics",
  "Haematology",
  "Infectious Diseases",
  "Nephrology",
  "Neurology",
  "Ophthalmology",
  "Pharmacology",
  "Psychiatry",
  "Respiratory",
  "Rheumatology",
];
