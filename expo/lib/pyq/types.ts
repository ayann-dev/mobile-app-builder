import type { Marks } from "../study";

/** A question as written in the content files. A 1-mark question with `options` is an MCQ; `answer` is the index of the right option. */
export type RawQuestion = [year: number, marks: Marks, text: string, steps: string[], options?: string[], answer?: number];

/** The four standard options of an Assertion–Reason question. */
export const AR = [
  "Both A and R are true, and R is the correct explanation of A.",
  "Both A and R are true, but R is not the correct explanation of A.",
  "A is true, but R is false.",
  "A is false, but R is true.",
];
