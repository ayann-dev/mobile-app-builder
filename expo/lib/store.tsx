import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

import { BREAK_MINUTES, dayKey, FOCUS_MINUTES } from "./study";

const KEY = "cbse-studio/progress/v1";

export type TaskId = "explainer" | "pyq" | "paper";

export interface Progress {
  /** First day of the board exam, ISO. */
  examDate: string;
  /** Checklist tasks ticked, by day. */
  checklist: Record<string, TaskId[]>;
  topicsDone: string[];
  downloads: string[];
  /** Question ids saved to the Mistake Vault, newest first. */
  vault: string[];
  lastChapter: string;
  /** Focus sessions finished, by day. */
  sessions: Record<string, number>;
  /** True while the progress shown is the example the app opens with. */
  example: boolean;
}

function exampleProgress(): Progress {
  return {
    examDate: new Date(2027, 1, 15, 10, 30).toISOString(),
    checklist: {},
    topicsDone: ["science-7-t1", "science-7-t2"],
    downloads: ["science-7-sheet"],
    vault: ["science-7-q7", "maths-4-q7"],
    lastChapter: "science-7",
    sessions: {},
    example: true,
  };
}

export type TimerMode = "focus" | "break";
export interface TimerState {
  mode: TimerMode;
  running: boolean;
  /** When a running timer ends, ms since epoch. */
  endsAt: number;
  /** What is left on a timer that is not running, ms. */
  remaining: number;
}

export const timerLength = (mode: TimerMode) => (mode === "focus" ? FOCUS_MINUTES : BREAK_MINUTES) * 60000;
const idle = (mode: TimerMode): TimerState => ({ mode, running: false, endsAt: 0, remaining: timerLength(mode) });

interface Store extends Progress {
  tasksToday: TaskId[];
  sessionsToday: number;
  toggleTask: (id: TaskId) => void;
  completeTask: (id: TaskId) => void;
  toggleTopic: (id: string) => void;
  saveDownload: (id: string) => void;
  /** Returns true when the question is now in the vault. */
  toggleVault: (id: string) => boolean;
  openChapter: (id: string) => void;
  setExamDate: (date: Date) => void;
  /** Clears all progress and returns what was there, for Undo. */
  startFresh: () => Progress;
  restore: (p: Progress) => void;
  timer: TimerState;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: (mode?: TimerMode) => void;
  /** Called when the running timer reaches zero. Returns the mode that just ended. */
  finishTimer: () => TimerMode;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [p, setP] = useState<Progress>(exampleProgress);
  const [timer, setTimer] = useState<TimerState>(() => idle("focus"));
  const loaded = useRef(false);
  const latest = useRef(p);
  latest.current = p;
  const timerRef = useRef(timer);
  timerRef.current = timer;

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setP({ ...exampleProgress(), ...(JSON.parse(raw) as Partial<Progress>) });
      })
      .catch(() => {})
      .finally(() => {
        loaded.current = true;
      });
  }, []);

  useEffect(() => {
    if (loaded.current) AsyncStorage.setItem(KEY, JSON.stringify(p)).catch(() => {});
  }, [p]);

  const update = useCallback((fn: (prev: Progress) => Progress) => {
    loaded.current = true;
    setP((prev) => ({ ...fn(prev), example: false }));
  }, []);

  const today = dayKey(new Date());

  const actions = useMemo(() => {
    const withTask = (prev: Progress, id: TaskId, on: boolean): Progress => {
      const key = dayKey(new Date());
      const now = prev.checklist[key] ?? [];
      const next = on ? (now.includes(id) ? now : [...now, id]) : now.filter((t) => t !== id);
      return { ...prev, checklist: { ...prev.checklist, [key]: next } };
    };
    return {
      toggleTask: (id: TaskId) => update((prev) => withTask(prev, id, !(prev.checklist[dayKey(new Date())] ?? []).includes(id))),
      completeTask: (id: TaskId) => update((prev) => withTask(prev, id, true)),
      toggleTopic: (id: string) =>
        update((prev) => {
          const done = prev.topicsDone.includes(id);
          const next = { ...prev, topicsDone: done ? prev.topicsDone.filter((t) => t !== id) : [...prev.topicsDone, id] };
          // Finishing an explainer is today's first task, so it ticks itself.
          return done ? next : withTask(next, "explainer", true);
        }),
      saveDownload: (id: string) => update((prev) => (prev.downloads.includes(id) ? prev : { ...prev, downloads: [...prev.downloads, id] })),
      toggleVault: (id: string) => {
        const saved = !latest.current.vault.includes(id);
        update((prev) => ({ ...prev, vault: prev.vault.includes(id) ? prev.vault.filter((q) => q !== id) : [id, ...prev.vault] }));
        return saved;
      },
      openChapter: (id: string) => update((prev) => (prev.lastChapter === id ? prev : { ...prev, lastChapter: id })),
      setExamDate: (date: Date) => update((prev) => ({ ...prev, examDate: date.toISOString() })),
      startFresh: () => {
        const before = latest.current;
        update((prev) => ({ ...prev, checklist: {}, topicsDone: [], downloads: [], vault: [], sessions: {} }));
        return before;
      },
      restore: (before: Progress) => {
        loaded.current = true;
        setP(before);
      },
      startTimer: () => setTimer((t) => (t.running ? t : { ...t, running: true, endsAt: Date.now() + t.remaining })),
      pauseTimer: () => setTimer((t) => (t.running ? { ...t, running: false, remaining: Math.max(0, t.endsAt - Date.now()) } : t)),
      resetTimer: (mode?: TimerMode) => setTimer((t) => idle(mode ?? t.mode)),
      finishTimer: () => {
        const ended = timerRef.current.mode;
        setTimer(idle(ended === "focus" ? "break" : "focus"));
        if (ended === "focus") {
          update((prev) => {
            const key = dayKey(new Date());
            return { ...prev, sessions: { ...prev.sessions, [key]: (prev.sessions[key] ?? 0) + 1 } };
          });
        }
        return ended;
      },
    };
  }, [update]);

  const value: Store = {
    ...p,
    ...actions,
    timer,
    tasksToday: p.checklist[today] ?? [],
    sessionsToday: p.sessions[today] ?? 0,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const store = useContext(Ctx);
  if (!store) throw new Error("useStore needs StoreProvider");
  return store;
}
