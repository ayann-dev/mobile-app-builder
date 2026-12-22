import { expect, test } from "bun:test";

import { chapterQuestions } from "./content";
import { BREAK_MINUTES, daysLeft, FOCUS_MINUTES, marksValue, PAPER_HOURS, scorePaper, yearStats } from "./study";

test("timers: 25 minute focus, 5 minute break, 3 hour paper", () => {
  expect(FOCUS_MINUTES).toBe(25);
  expect(BREAK_MINUTES).toBe(5);
  expect(PAPER_HOURS).toBe(3);
});

test("days left counts whole days to the exam and stops at zero", () => {
  expect(daysLeft(new Date(2026, 11, 22, 23, 0), new Date(2027, 1, 15, 9, 0))).toBe(55);
  expect(daysLeft(new Date(2027, 2, 1), new Date(2027, 1, 15))).toBe(0);
});

test("year trend covers 2026 back to 2017 with questions and marks per year", () => {
  for (const id of ["science-7", "maths-4"]) {
    const stats = yearStats(chapterQuestions(id));
    expect(stats.map((s) => s.year)).toEqual([2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017]);
    expect(stats[0]).toMatchObject({ count: 4, marks: 9 });
    expect(stats[1]).toMatchObject({ count: 3, marks: 8 });
    expect(stats[2]).toMatchObject({ count: 5, marks: 11 });
    expect(stats[5]).toMatchObject({ count: 0, cancelled: true });
  }
});

test("self-evaluation never awards more than a question carries", () => {
  const qs = chapterQuestions("maths-4").filter((q) => q.year === 2025);
  expect(marksValue("case")).toBe(4);
  expect(scorePaper(qs, { [qs[0].id]: 9, [qs[1].id]: 1 })).toEqual({ scored: 2, total: 8, percent: 25 });
});
