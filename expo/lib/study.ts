// Pure study rules: no react-native imports, so `bun test` can run them.

export type Marks = 1 | 2 | 3 | 5 | "case";

export interface Question {
  id: string;
  year: number;
  marks: Marks;
  text: string;
  /** Marking-scheme value points, one per step. `[[word]]` marks a scoring keyword. */
  steps: string[];
}

export const FOCUS_MINUTES = 25;
export const BREAK_MINUTES = 5;
export const PAPER_HOURS = 3;
export const PYQ_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017] as const;
/** CBSE cancelled the Class 10 board exam this year, so it has no paper. */
export const CANCELLED_YEAR = 2021;

/** A case-based question carries 4 marks. */
export function marksValue(m: Marks): number {
  return m === "case" ? 4 : m;
}

export function marksLabel(m: Marks): string {
  return m === "case" ? "Case-Based" : `${m}M`;
}

export interface YearStat {
  year: number;
  count: number;
  marks: number;
  cancelled: boolean;
}

/** Questions asked and marks carried by a chapter in each of the last ten board exams, newest first. */
export function yearStats(questions: readonly Question[]): YearStat[] {
  return PYQ_YEARS.map((year) => {
    const asked = questions.filter((q) => q.year === year);
    return {
      year,
      count: asked.length,
      marks: asked.reduce((sum, q) => sum + marksValue(q.marks), 0),
      cancelled: year === CANCELLED_YEAR,
    };
  });
}

/** Whole days from today to the exam day; 0 on the day and after it. */
export function daysLeft(now: Date, exam: Date): number {
  const a = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const b = new Date(exam.getFullYear(), exam.getMonth(), exam.getDate()).getTime();
  return Math.max(0, Math.round((b - a) / 86400000));
}

/** Share of the school session (1 April before the exam) already behind the student. */
export function sessionProgress(now: Date, exam: Date): number {
  const start = new Date(exam.getMonth() >= 3 ? exam.getFullYear() : exam.getFullYear() - 1, 3, 1).getTime();
  const span = exam.getTime() - start;
  if (span <= 0) return 1;
  return Math.min(1, Math.max(0, (now.getTime() - start) / span));
}

export function dayKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Self-evaluation total: marks the student awarded themselves, never more than a question carries. */
export function scorePaper(questions: readonly Question[], awarded: Record<string, number>) {
  let scored = 0;
  let total = 0;
  for (const q of questions) {
    const max = marksValue(q.marks);
    total += max;
    scored += Math.min(max, Math.max(0, awarded[q.id] ?? 0));
  }
  return { scored, total, percent: total ? Math.round((scored / total) * 100) : 0 };
}

/** Splits `text` on `[[keyword]]` marks. */
export function splitKeywords(text: string): { text: string; key: boolean }[] {
  return text
    .split(/(\[\[.*?\]\])/)
    .filter(Boolean)
    .map((part) => (part.startsWith("[[") ? { text: part.slice(2, -2), key: true } : { text: part, key: false }));
}
